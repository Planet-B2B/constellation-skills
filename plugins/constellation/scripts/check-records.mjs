#!/usr/bin/env node
/**
 * Checks the setup's own records in `.agentsetup/` against the schemas of this
 * installed pack, so that a setup needs no JSON Schema validator on the
 * machine. Zero dependencies, and it only reads.
 *
 *   node check-records.mjs --repo <repository root> <record> [<record> …]
 *
 * A record is one of RECORDS, without its folder or `.json`.
 *
 * It implements the JSON Schema 2020-12 keywords those schemas use and refuses
 * any other, so a schema it cannot read in full never passes a record. A test
 * holds its verdicts to a full validator's.
 *
 * Prints one line of JSON for each record, `{ record, status, problems }`:
 * status is `valid`, `invalid`, `missing` or `unreadable`, and each problem is
 * `{ field, rule }`, a JSON pointer and the schema keyword it fails. Nothing
 * from the record is printed: a key the schema does not know is reported by its
 * parent. Exit code: 0 when every record is valid, 1 when one is not, 2 when
 * the check itself could not run.
 */

import { lstatSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';

import { isMain } from './tree-digest.mjs';

export const RECORDS = ['setup-state', 'security', 'secret-scan', 'scorecard', 'readiness'];
const FOLDER = '.agentsetup';
const PACK = fileURLToPath(new URL('..', import.meta.url));
const SCHEMAS = ['skills', 'setup', 'references'];
const MAX_PROBLEMS = 20;

/** @typedef {{ [keyword: string]: unknown }} SchemaObject */
/** @typedef {SchemaObject | boolean} Schema */
/** @typedef {{ field: string, rule: string }} Problem */
/** @typedef {'valid' | 'invalid' | 'missing' | 'unreadable'} Status */
/** @typedef {{ record: string, status: Status, problems: Problem[] }} RecordResult */
/** @typedef {{ schema: SchemaObject, value: unknown, field: string, root: SchemaObject }} Place */
/** @typedef {(operand: unknown, place: Place) => Problem[]} Rule */

/** @param {unknown} value @returns {value is Record<string, unknown>} */
function isObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** @param {unknown} value @param {string} type */
function hasType(value, type) {
  if (type === 'null') return value === null;
  if (type === 'array') return Array.isArray(value);
  if (type === 'object') return isObject(value);
  if (type === 'integer') return Number.isInteger(value);
  return typeof value === type;
}

/** @param {string} field @param {string | number} key */
function under(field, key) {
  return `${field}/${String(key).replaceAll('~', '~0').replaceAll('/', '~1')}`;
}

/** @param {SchemaObject} root @param {string} reference @returns {Schema} */
function resolve(root, reference) {
  /** @type {unknown} */
  let found = reference.startsWith('#/') ? root : undefined;
  for (const part of reference.slice(2).split('/')) {
    found = isObject(found) ? found[part] : undefined;
  }
  if (!isObject(found)) throw new Error(`unresolved reference ${reference}`);
  return found;
}

/** @param {Schema} schema @param {Place} place */
function matches(schema, place) {
  return problemsOf(schema, place.value, place.field, place.root).length === 0;
}

/**
 * A rule whose operand has a known shape: `assertSupported` and the pack's own
 * tests hold the schemas to it.
 * @template Operand
 * @param {(operand: Operand, place: Place) => Problem[]} run
 * @returns {Rule}
 */
function rule(run) {
  return (operand, place) => run(/** @type {Operand} */ (operand), place);
}

/**
 * The rule for a keyword that either holds or fails at its own place, and that
 * says nothing about a value of another type.
 * @template Operand
 * @template Value
 * @param {string} keyword
 * @param {(value: unknown) => value is Value} applies
 * @param {(operand: Operand, value: Value, place: Place) => boolean} holds
 * @returns {Rule}
 */
function simple(keyword, applies, holds) {
  return (operand, place) =>
    !applies(place.value) || holds(/** @type {Operand} */ (operand), place.value, place)
      ? []
      : [{ field: place.field, rule: keyword }];
}

/** @param {unknown} _value @returns {_value is unknown} */
const isAny = (_value) => true;
/** @param {unknown} value @returns {value is string} */
const isText = (value) => typeof value === 'string';
/** @param {unknown} value @returns {value is number} */
const isNumber = (value) => typeof value === 'number';
/** @param {unknown} value @returns {value is unknown[]} */
const isList = (value) => Array.isArray(value);

/** @param {string} keyword @param {(limit: number, value: string) => boolean} holds */
const textLimit = (keyword, holds) => simple(keyword, isText, holds);
/** @param {string} keyword @param {(limit: number, value: number) => boolean} holds */
const numberLimit = (keyword, holds) => simple(keyword, isNumber, holds);
/** @param {string} keyword @param {(limit: number, value: unknown[]) => boolean} holds */
const listLimit = (keyword, holds) => simple(keyword, isList, holds);

/** @param {Schema[]} schemas @param {Place} place */
const countMatching = (schemas, place) => schemas.filter((schema) => matches(schema, place)).length;

/** @param {unknown[]} list */
const allDiffer = (list) =>
  list.every((item, index) =>
    list.slice(index + 1).every((other) => !isDeepStrictEqual(item, other)),
  );

/** @type {Record<string, Rule>} */
const RULES = {
  type: simple('type', isAny, (/** @type {string | string[]} */ types, value) =>
    [types].flat().some((type) => hasType(value, type)),
  ),
  const: simple('const', isAny, (expected, value) => isDeepStrictEqual(value, expected)),
  enum: simple('enum', isAny, (/** @type {unknown[]} */ allowed, value) =>
    allowed.some((item) => isDeepStrictEqual(value, item)),
  ),
  minLength: textLimit('minLength', (limit, value) => [...value].length >= limit),
  maxLength: textLimit('maxLength', (limit, value) => [...value].length <= limit),
  pattern: simple('pattern', isText, (/** @type {string} */ pattern, value) =>
    new RegExp(pattern, 'u').test(value),
  ),
  minimum: numberLimit('minimum', (limit, value) => value >= limit),
  maximum: numberLimit('maximum', (limit, value) => value <= limit),
  minItems: listLimit('minItems', (limit, value) => value.length >= limit),
  maxItems: listLimit('maxItems', (limit, value) => value.length <= limit),
  uniqueItems: simple(
    'uniqueItems',
    isList,
    (/** @type {boolean} */ unique, value) => !unique || allDiffer(value),
  ),
  contains: simple('contains', isList, (/** @type {Schema} */ schema, list, place) => {
    const count = list.filter((value) => matches(schema, { ...place, value })).length;
    const least = /** @type {number} */ (place.schema.minContains ?? 1);
    const most = /** @type {number} */ (place.schema.maxContains ?? Infinity);
    return count >= least && count <= most;
  }),
  required: rule((/** @type {string[]} */ keys, { value, field }) =>
    isObject(value)
      ? keys
          .filter((key) => !Object.hasOwn(value, key))
          .map((key) => ({ field: under(field, key), rule: 'required' }))
      : [],
  ),
  properties: rule((/** @type {Record<string, Schema>} */ schemas, { value, field, root }) =>
    isObject(value)
      ? Object.entries(schemas)
          .filter(([key]) => Object.hasOwn(value, key))
          .flatMap(([key, schema]) => problemsOf(schema, value[key], under(field, key), root))
      : [],
  ),
  // An unknown key is reported by its parent: its name could hold anything.
  additionalProperties: simple('additionalProperties', isObject, (_refused, value, { schema }) =>
    Object.keys(value).every((key) => Object.hasOwn(schema.properties ?? {}, key)),
  ),
  prefixItems: rule((/** @type {Schema[]} */ schemas, { value, field, root }) =>
    Array.isArray(value)
      ? schemas
          .slice(0, value.length)
          .flatMap((schema, index) => problemsOf(schema, value[index], under(field, index), root))
      : [],
  ),
  items: rule((/** @type {Schema} */ schema, place) => {
    if (!Array.isArray(place.value)) return [];
    const from = /** @type {Schema[]} */ (place.schema.prefixItems ?? []).length;
    return place.value.flatMap((item, index) =>
      index < from ? [] : problemsOf(schema, item, under(place.field, index), place.root),
    );
  }),
  allOf: rule((/** @type {Schema[]} */ schemas, { value, field, root }) =>
    schemas.flatMap((schema) => problemsOf(schema, value, field, root)),
  ),
  anyOf: simple(
    'anyOf',
    isAny,
    (/** @type {Schema[]} */ schemas, _value, place) => countMatching(schemas, place) > 0,
  ),
  oneOf: simple(
    'oneOf',
    isAny,
    (/** @type {Schema[]} */ schemas, _value, place) => countMatching(schemas, place) === 1,
  ),
  not: simple(
    'not',
    isAny,
    (/** @type {Schema} */ schema, _value, place) => !matches(schema, place),
  ),
  if: rule((/** @type {Schema} */ condition, place) => {
    const { schema, value, field, root } = place;
    const branch = matches(condition, place) ? schema.then : schema.else;
    return problemsOf(/** @type {Schema} */ (branch ?? true), value, field, root);
  }),
  $ref: rule((/** @type {string} */ reference, { value, field, root }) =>
    problemsOf(resolve(root, reference), value, field, root),
  ),
};

/** Keywords read by another keyword's rule, or that only describe. */
const PASSIVE = new Set(
  '$schema $defs title description then else minContains maxContains'.split(' '),
);

/**
 * Every place where `value` breaks `schema`.
 * @param {Schema} schema
 * @param {unknown} value
 * @param {string} field
 * @param {SchemaObject} root
 * @returns {Problem[]}
 */
function problemsOf(schema, value, field, root) {
  if (typeof schema === 'boolean') return schema ? [] : [{ field, rule: 'false' }];
  return Object.entries(schema).flatMap(
    ([keyword, operand]) => RULES[keyword]?.(operand, { schema, value, field, root }) ?? [],
  );
}

/** @param {SchemaObject} schema @returns {Schema[]} */
function childrenOf(schema) {
  const named = ['properties', '$defs'].flatMap((keyword) => Object.values(schema[keyword] ?? {}));
  const listed = ['allOf', 'anyOf', 'oneOf', 'prefixItems'].flatMap(
    (keyword) => /** @type {Schema[]} */ (schema[keyword] ?? []),
  );
  const single = ['items', 'contains', 'not', 'if', 'then', 'else'].flatMap((keyword) =>
    schema[keyword] === undefined ? [] : [/** @type {Schema} */ (schema[keyword])],
  );
  return [...named, ...listed, ...single];
}

/**
 * Refuses a schema that uses anything this file does not implement.
 * @param {Schema} schema
 * @param {SchemaObject} root
 */
export function assertSupported(schema, root) {
  if (typeof schema === 'boolean') return;
  if (!isObject(schema)) throw new Error('a schema is neither an object nor a boolean');
  for (const keyword of Object.keys(schema)) {
    if (!Object.hasOwn(RULES, keyword) && !PASSIVE.has(keyword)) {
      throw new Error(`unsupported schema keyword ${keyword}`);
    }
  }
  if ((schema.additionalProperties ?? false) !== false) {
    throw new Error('additionalProperties is supported only as false');
  }
  if (typeof schema.$ref === 'string') resolve(root, schema.$ref);
  for (const child of childrenOf(schema)) assertSupported(child, root);
}

/**
 * @param {SchemaObject} schema
 * @param {unknown} value
 * @returns {Problem[]} each problem once, at most MAX_PROBLEMS
 */
export function findProblems(schema, value) {
  assertSupported(schema, schema);
  const seen = new Map(
    problemsOf(schema, value, '', schema).map((problem) => [
      `${problem.field} ${problem.rule}`,
      problem,
    ]),
  );
  return [...seen.values()].slice(0, MAX_PROBLEMS);
}

/** @param {string} record @param {string} text @returns {SchemaObject} */
function parseSchema(record, text) {
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`the ${record} schema is not JSON`);
  }
}

/** @param {string} record @returns {SchemaObject} */
function schemaFor(record) {
  // A link anywhere below the pack could put another schema in place of its own.
  let folder = PACK;
  for (const name of SCHEMAS) {
    folder = join(folder, name);
    if (!lstatSync(folder).isDirectory()) throw new Error("the pack's schema folder is a link");
  }
  const file = join(folder, `${record}.schema.json`);
  if (!lstatSync(file).isFile()) throw new Error(`the ${record} schema is not a regular file`);
  const schema = parseSchema(record, readFileSync(file, 'utf8'));
  assertSupported(schema, schema);
  return schema;
}

/** @param {unknown} error */
function isMissing(error) {
  return error instanceof Error && 'code' in error && error.code === 'ENOENT';
}

/**
 * @param {string} repo
 * @param {string} record
 * @param {SchemaObject} schema
 * @returns {RecordResult}
 * @throws when the schema cannot be applied: that is never the record's fault
 */
function checkRecord(repo, record, schema) {
  /** @type {unknown} */
  let value;
  try {
    const folder = join(repo, FOLDER);
    const file = join(folder, `${record}.json`);
    // A link could point the check at a file outside the repository.
    if (!lstatSync(folder).isDirectory() || !lstatSync(file).isFile()) {
      return { record, status: 'unreadable', problems: [] };
    }
    // As the adapter's check reads them: a byte order mark makes a record unreadable.
    const text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(
      readFileSync(file),
    );
    value = JSON.parse(text);
  } catch (error) {
    // The message can quote the record, so only the status leaves here.
    return { record, status: isMissing(error) ? 'missing' : 'unreadable', problems: [] };
  }
  const problems = findProblems(schema, value);
  return { record, status: problems.length === 0 ? 'valid' : 'invalid', problems };
}

/**
 * @param {string} repo
 * @param {readonly string[]} records
 * @returns {RecordResult[]}
 */
export function checkRecords(repo, records) {
  if (!lstatSync(repo).isDirectory()) throw new Error('--repo is not a directory');
  const schemas = records.map(schemaFor);
  return records.map((record, index) => checkRecord(repo, record, schemas[index]));
}

/**
 * @param {readonly string[]} argv
 * @returns {{ repo: string, records: string[] }}
 */
export function parseArgs(argv) {
  const [flag, repo, ...records] = argv;
  const known = records.length > 0 && records.every((record) => RECORDS.includes(record));
  if (flag !== '--repo' || !repo || repo.startsWith('--') || !known) {
    throw new Error(
      `usage: node check-records.mjs --repo <repository root> <record> …, each one of ${RECORDS.join(', ')}`,
    );
  }
  return { repo, records };
}

if (isMain(import.meta)) {
  try {
    const { repo, records } = parseArgs(process.argv.slice(2));
    const results = checkRecords(repo, records);
    for (const result of results) console.log(JSON.stringify(result));
    process.exitCode = results.every(({ status }) => status === 'valid') ? 0 : 1;
  } catch (error) {
    console.error(error instanceof Error ? error.message : 'the check could not run');
    process.exitCode = 2;
  }
}
