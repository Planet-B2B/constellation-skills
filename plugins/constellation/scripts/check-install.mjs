#!/usr/bin/env node
/**
 * Reports whether an installed copy of this plugin is the release it claims
 * to be: its tree digest against the release's `treeDigest`, read from the
 * release's `manifest.json` by the caller. Zero dependencies, so the setup can
 * run it before the repository has a pin.
 *
 *   node check-install.mjs --installed <plugin dir> --expect <sha256:…>
 *
 * It leaves out exactly what `check-pin.mjs` leaves out of an installed tree:
 * `manifest.json` and the client's runtime state (`INSTALLED_RUNTIME_FILES`,
 * `INSTALLED_RUNTIME_DIRS`, such as Claude Code's `.in_use/`), so a healthy
 * install is not reported as stale. A symbolic link or any other non-regular
 * entry makes the result `fail`.
 *
 * This catches a stale or mixed install: files from another release, or a
 * partial update. It is not what makes the install trusted; the install is
 * trusted because the person installed it from the pack's marketplace at a
 * release tag.
 *
 * Prints one line of JSON, `{ check: "install-matches-release", status,
 * evidence }`, where status is `pass`, `fail` or `unknown`. Exit code: 0 for
 * pass, 1 for fail, 2 for unknown or a usage error.
 */

import { existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { INSTALLED_RUNTIME_DIRS, INSTALLED_RUNTIME_FILES } from './check-pin.mjs';
import { DIGEST_RE, treeDigest } from './tree-digest.mjs';

export const CHECK_NAME = 'install-matches-release';

/** @typedef {{ check: string, status: 'pass' | 'fail' | 'unknown', evidence: string }} CheckResult */

/** @param {unknown} error */
function messageOf(error) {
  if (error instanceof Error) return error.message;
  return typeof error === 'string' ? error : 'unknown error';
}

/**
 * Whether a tree-digest error is the tree's fault (a link, a non-regular
 * entry, a name the listing cannot carry) rather than a read that failed.
 * @param {string} message
 */
function isTreeRefusal(message) {
  return message.startsWith('tree digest: ');
}

/**
 * The installed copy at `installed` against the release digest `expect`.
 * @param {{ installed: string, expect: string }} options
 * @returns {CheckResult}
 */
export function checkInstall({ installed, expect }) {
  if (!DIGEST_RE.test(expect)) {
    return {
      check: CHECK_NAME,
      status: 'unknown',
      evidence: `the expected digest is not sha256:<64 hex>: ${JSON.stringify(expect)}`,
    };
  }
  if (!existsSync(installed) || !statSync(installed).isDirectory()) {
    return {
      check: CHECK_NAME,
      status: 'unknown',
      evidence: `no installed plugin directory at ${installed}`,
    };
  }
  try {
    const actual = treeDigest(
      installed,
      ['manifest.json', ...INSTALLED_RUNTIME_FILES],
      INSTALLED_RUNTIME_DIRS,
    );
    return actual === expect
      ? { check: CHECK_NAME, status: 'pass', evidence: actual }
      : { check: CHECK_NAME, status: 'fail', evidence: `installed ${actual}, release ${expect}` };
  } catch (error) {
    const message = messageOf(error);
    return {
      check: CHECK_NAME,
      status: isTreeRefusal(message) ? 'fail' : 'unknown',
      evidence: message,
    };
  }
}

/**
 * @param {readonly string[]} argv
 * @returns {{ installed: string, expect: string }}
 */
export function parseArgs(argv) {
  /** @type {{ installed?: string, expect?: string }} */
  const options = {};
  for (let index = 0; index < argv.length; index += 1) {
    const flag = argv[index];
    if (flag !== '--installed' && flag !== '--expect') throw new Error(`unknown argument ${flag}`);
    const value = argv[index + 1];
    if (value === undefined || value === '' || value.startsWith('--')) {
      throw new Error(`${flag} needs a value`);
    }
    if (flag === '--installed') options.installed = value;
    else options.expect = value;
    index += 1;
  }
  if (options.installed === undefined || options.expect === undefined) {
    throw new Error('usage: node check-install.mjs --installed <plugin dir> --expect <sha256:…>');
  }
  return { installed: options.installed, expect: options.expect };
}

/** @param {CheckResult} result */
export function exitCodeFor(result) {
  if (result.status === 'pass') return 0;
  return result.status === 'fail' ? 1 : 2;
}

function isMain() {
  return (
    process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)
  );
}

if (isMain()) {
  /** @type {{ installed: string, expect: string }} */
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(messageOf(error));
    process.exit(2);
  }
  const result = checkInstall(options);
  console.log(JSON.stringify(result));
  process.exit(exitCodeFor(result));
}
