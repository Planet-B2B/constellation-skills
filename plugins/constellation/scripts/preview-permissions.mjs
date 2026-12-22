// Print a proposal only. Resolve the release snapshot beside this script,
// regardless of the repository from which the person runs it.
import { readFileSync, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/**
 * @param {string} root
 * @param {string} digest
 */
export function installRule(root, digest) {
  if (!/^sha256:[a-f0-9]{64}$/.test(digest) || !/^\/[a-zA-Z0-9_@./+-]+$/.test(root)) {
    throw new Error('Expected a release digest and a simple absolute POSIX installation path.');
  }
  return `Bash(node ${root}/scripts/check-install.mjs --installed ${root} --expect ${digest})`;
}

/** @param {string[]} flags */
export function previewPermissions(flags = []) {
  const options = new Set(flags);
  const count = options.size;
  const connector = options.delete('--include-connector-reads');
  const prefix = '--install-digest=';
  const install = flags.find((flag) => flag.startsWith(prefix));
  if (install) options.delete(install);
  if (options.size || count !== flags.length) {
    throw new Error('Unknown or repeated permission preview option.');
  }
  const allow = [
    'Bash(git rev-parse --show-toplevel)',
    'Bash(echo "$CLAUDE_CODE_REMOTE")',
    'Bash(claude plugin list --json)',
    'Bash(claude plugin marketplace list --json)',
  ];
  if (install) {
    const root = fileURLToPath(new URL('../', import.meta.url)).slice(0, -1);
    allow.push(installRule(root, install.slice(prefix.length)));
  }
  if (!connector) return { permissions: { allow } };
  const snapshot = new URL('../skills/setup/references/read-tools.json', import.meta.url);
  const { schemaVersion, tools } = JSON.parse(readFileSync(snapshot, 'utf8'));
  if (
    schemaVersion !== 1 ||
    !Array.isArray(tools) ||
    !tools.length ||
    tools.some((tool) => typeof tool !== 'string' || !/^[a-z][a-z0-9_]*$/.test(tool))
  ) {
    throw new Error('Invalid connector read list. No permissions proposed.');
  }

  for (const tool of tools) allow.push(`mcp__plugin_constellation_constellation__${tool}`);
  return { permissions: { allow } };
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(previewPermissions(process.argv.slice(2)), null, 2));
}
