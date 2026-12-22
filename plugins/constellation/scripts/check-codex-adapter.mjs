import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, lstatSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual, parseArgs } from 'node:util';
import { isMain } from './tree-digest.mjs';

const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });
const adapter = '.codex/config.toml';
const template = new URL(
  '../skills/setup/references/templates/clients/codex/dot-codex/config.toml',
  import.meta.url,
);
const policyKey = 'sandbox_workspace_write';
const fullId = /^(?:[a-f0-9]{40}|[a-f0-9]{64})$/;
/** @type {{stdio: ['pipe', 'pipe', 'ignore'], env: NodeJS.ProcessEnv}} */
const options = {
  stdio: ['pipe', 'pipe', 'ignore'],
  env: { PATH: '/usr/bin:/bin', GIT_NO_LAZY_FETCH: '1', GIT_TERMINAL_PROMPT: '0' },
};

// Only internal, value-free labels may cross the command-line boundary.
class MissingTool extends Error {}

// A client checkout can appear first on PATH. Use only known installation paths.
function python() {
  // Probe without client data. Apple's system Python may predate tomllib.
  const candidates = [
    '/opt/homebrew/bin/python3',
    '/usr/local/bin/python3',
    '/usr/bin/python3',
    '/usr/bin/python3.15',
    '/usr/bin/python3.14',
    '/usr/bin/python3.13',
    '/usr/bin/python3.12',
    '/usr/bin/python3.11',
  ];
  const executable = candidates.find(
    (candidate) =>
      existsSync(candidate) &&
      spawnSync(candidate, ['-I', '-c', 'import tomllib'], {
        ...options,
        timeout: 5000,
      }).status === 0,
  );
  if (!executable) throw new MissingTool('missing-python');
  return executable;
}

function gitBinary() {
  const candidates = ['/usr/bin/git', '/opt/homebrew/bin/git', '/usr/local/bin/git'];
  const executable = candidates.find((candidate) => existsSync(candidate));
  if (!executable) throw new MissingTool('missing-git');
  return executable;
}

// Supply data only over stdin. Keep TOML scalars typed, including large integers,
// dates and booleans. Neither the parser nor Git prints client data on errors.
/**
 * @param {Buffer[]} files
 */
function parseSettings(files) {
  const parser = `
import json, sys, tomllib
def typed(value):
    if isinstance(value, dict):
        return {key: typed(item) for key, item in value.items()}
    if isinstance(value, list):
        return [typed(item) for item in value]
    return repr(value)
print(json.dumps([typed(tomllib.loads(text)) for text in json.load(sys.stdin)]))
`;
  const input = JSON.stringify(files.map((file) => decoder.decode(file)));
  return JSON.parse(
    execFileSync(python(), ['-I', '-c', parser], { ...options, input, encoding: 'utf8' }),
  );
}

/**
 * @param {Buffer} original
 * @param {Buffer} current
 * @param {Buffer} defaultsFile
 */
function settingsMatch(original, current, defaultsFile) {
  const [expected, defaults, actual] = parseSettings([original, defaultsFile, current]);
  const policy = expected[policyKey] ?? {};
  if (typeof policy !== 'object' || Array.isArray(policy)) return false;
  const merged = { ...defaults, ...expected, [policyKey]: { ...defaults[policyKey], ...policy } };
  return (
    isDeepStrictEqual(merged, actual) &&
    Object.entries(defaults).every(([key, value]) => key === policyKey || merged[key] === value) &&
    Object.entries(defaults[policyKey]).every(([key, value]) => merged[policyKey][key] === value)
  );
}

// Match both the directory and file. A globstar can consume zero components.
/**
 * @param {string[]} paths
 */
function excluded(paths) {
  if (!paths.length) return false;
  const matcher = `
import fnmatch, json, posixpath, sys
def covers(path):
    pattern = posixpath.normpath(path.replace(chr(92), "/")).casefold()
    if pattern in (".", "/"):
        return True
    parts = (".codex", "config.toml")
    depths = {0}
    for component in pattern.split("/"):
        if component == "**":
            depths = set(range(min(depths), len(parts) + 1))
        else:
            depths = {n + 1 for n in depths if n < len(parts) and fnmatch.fnmatchcase(parts[n], component)}
        if not depths:
            return False
    return True
print(json.dumps(any(map(covers, json.load(sys.stdin)))))
`;
  return JSON.parse(
    execFileSync(python(), ['-I', '-c', matcher], {
      ...options,
      input: JSON.stringify(paths),
      encoding: 'utf8',
    }),
  );
}

/**
 * @param {string} repo
 * @param {string} name
 * @param {unknown} fallback
 */
function record(repo, name, fallback) {
  const file = join(repo, '.agentsetup', name);
  const stat = lstatSync(file, { throwIfNoEntry: false });
  if (!stat) return fallback;
  if (!stat.isFile()) throw new Error('Invalid setup record');
  return JSON.parse(decoder.decode(readFileSync(file)));
}

/**
 * @param {string} repo
 * @param {boolean|undefined} head
 */
function permitted(repo, head) {
  if (!lstatSync(join(repo, '.agentsetup')).isDirectory()) return false;
  /** @type {{deferred: {phase: number, item: string}[]}} */
  const state = record(repo, 'setup-state.json', { deferred: [] });
  if (
    state.deferred.some(
      ({ phase, item }) =>
        phase === 3 && item.includes(adapter) && (head || !item.startsWith(adapter + ' pending')),
    )
  )
    return false;
  const security = record(repo, 'security.json', undefined);
  const paths = [];
  if (security !== undefined) {
    if (security.codeToProvider.answer !== 'yes') return false;
    paths.push(...security.excludedPaths.paths);
  }
  /** @type {{excludedPaths?: string[], findings: {path: string}[]}} */
  const scan = record(repo, 'secret-scan.json', undefined);
  return !excluded([
    ...paths,
    ...(scan.excludedPaths ?? []),
    ...scan.findings.map((finding) => finding.path),
  ]);
}

/** @param {string} repo */
function gitOptions(repo) {
  return { ...options, cwd: repo };
}

/**
 * @param {string} repo
 * @param {string|undefined} id
 */
function commitId(repo, id) {
  if (!id || !fullId.test(id)) throw new Error('Expected a full commit ID');
  // Read the supplied ID on stdin. Only pass Git's canonical commit IDs to commands.
  const [resolved, type] = execFileSync(
    gitBinary(),
    ['--no-replace-objects', 'cat-file', '--batch-check=%(objectname) %(objecttype)'],
    { ...options, cwd: repo, input: id + '\n', encoding: 'utf8' },
  )
    .trim()
    .split(' ');
  if (type !== 'commit' || resolved !== id) throw new Error('Not a commit');
  return resolved;
}

// The batch protocol frames raw bytes with a header and one trailing newline.
// Keep repository data out of argv and reject short or unexpected responses.
/**
 * @param {string} repo
 * @param {string} object
 * @param {'tree' | 'blob'} expected
 */
function readObject(repo, object, expected) {
  const response = execFileSync(gitBinary(), ['--no-replace-objects', 'cat-file', '--batch'], {
    ...gitOptions(repo),
    input: object + '\n',
  });
  const end = response.indexOf(10);
  const header = response.subarray(0, end).toString('ascii');
  if (header === object + ' missing') throw new Error('Missing Git object');
  const [id, type, size] = header.split(' ');
  const content = response.subarray(end + 1, -1);
  if (
    end < 0 ||
    !fullId.test(id) ||
    type !== expected ||
    content.length !== Number(size) ||
    response.at(-1) !== 10
  )
    throw new Error('Invalid Git object response');
  return content;
}

// Older Git versions do not expose objectmode in --batch-check. Each binary
// tree entry is mode, space, filename, NUL and a raw SHA-1 or SHA-256 digest.
/**
 * @param {Buffer} tree
 * @param {string} name
 * @param {number} width
 */
function treeEntry(tree, name, width) {
  const filename = Buffer.from(name);
  for (let offset = 0; offset < tree.length; ) {
    const space = tree.indexOf(32, offset);
    const nul = tree.indexOf(0, offset);
    const next = nul + 1 + width;
    if (space <= offset || nul <= space || next > tree.length) throw new Error('Invalid Git tree');
    if (tree.subarray(space + 1, nul).equals(filename)) {
      return {
        mode: tree.subarray(offset, space).toString('utf8'),
        id: tree.subarray(nul + 1, next).toString('hex'),
      };
    }
    offset = next;
  }
  return undefined;
}

/**
 * @param {string} repo
 * @param {string} commit
 */
function entry(repo, commit) {
  // A missing object in a partial clone is not proof of an absent file.
  const width = commit.length / 2;
  const root = readObject(repo, commit + '^{tree}', 'tree');
  const folder = treeEntry(root, '.codex', width);
  if (!folder) return undefined;
  if (folder.mode !== '40000') throw new Error('Expected an adapter directory');
  const file = treeEntry(readObject(repo, folder.id, 'tree'), 'config.toml', width);
  if (file && file.mode !== '100644' && file.mode !== '100755')
    throw new Error('Expected a regular file');
  return file;
}

/**
 * @param {string} repo
 * @param {string} commit
 */
function blob(repo, commit) {
  const descriptor = entry(repo, commit);
  if (!descriptor) return Buffer.alloc(0);
  return readObject(repo, descriptor.id, 'blob');
}

/**
 * @param {string} repo
 * @param {string} base
 * @param {string|undefined} integration
 */
function publicationHead(repo, base, integration) {
  const target = commitId(repo, integration);
  const head = commitId(
    repo,
    execFileSync(
      gitBinary(),
      ['--no-replace-objects', 'rev-parse', '--verify', 'HEAD'],
      gitOptions(repo),
    )
      .toString()
      .trim(),
  );
  for (const descendant of [head, target]) {
    execFileSync(
      gitBinary(),
      ['--no-replace-objects', 'merge-base', '--is-ancestor', '--', base, descendant],
      gitOptions(repo),
    );
  }
  if (!isDeepStrictEqual(entry(repo, base), entry(repo, target)))
    throw new Error('Integration adapter changed');
  return head;
}

/**
 * @param {string} repo
 * @param {string[]} args
 */
function inspectAdapter(repo, args) {
  let reason = 'arguments';
  try {
    const { values } = parseArgs({
      args,
      options: {
        base: { type: 'string' },
        head: { type: 'boolean' },
        integration: { type: 'string' },
      },
    });
    reason = 'repository';
    const prefix = execFileSync(
      gitBinary(),
      ['--no-replace-objects', 'rev-parse', '--show-prefix'],
      gitOptions(repo),
    );
    if (prefix.toString().trim()) return { reason };
    reason = 'security';
    if (!permitted(repo, values.head)) return { reason };
    reason = 'adapter-path';
    const file = join(repo, adapter);
    if (!lstatSync(join(repo, '.codex')).isDirectory() || !lstatSync(file).isFile())
      return { reason };
    const current = readFileSync(file);
    reason = 'template';
    const defaults = readFileSync(template);
    reason = 'base';
    const base = commitId(repo, values.base);
    const original = blob(repo, base);
    reason = 'integration';
    const head = values.head && publicationHead(repo, base, values.integration);
    reason = 'settings';
    if (!settingsMatch(original, current, defaults)) return { reason };
    if (!head) return { result: 'verified' };
    reason = 'commit';
    if (!blob(repo, head).equals(current)) return { reason };
    return { result: 'verified ' + head };
  } catch (error) {
    return { reason: error instanceof MissingTool ? error.message : reason };
  }
}

/**
 * @param {string} repo
 * @param {string[]} args
 */
export function verify(repo, args) {
  return inspectAdapter(repo, args).result ?? 'pending';
}

if (isMain(import.meta)) {
  const { result, reason } = inspectAdapter(process.cwd(), process.argv.slice(2));
  console.log(result ?? 'pending');
  if (reason) console.error(reason);
  process.exitCode = result ? 0 : 1;
}
