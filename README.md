# Constellation — skill pack

## Quick start

In an interactive Claude Code session, run:

```text
/plugin marketplace add Planet-B2B/constellation-skills
/plugin install constellation@constellation-skills
/constellation:start
```

1. The first command adds this repository as a plugin marketplace named
   `constellation-skills`.
2. The second installs the `constellation` plugin from it.
3. The third runs the `start` skill: it checks that the Constellation connector
   is connected, settles your organisation, looks for your team's defaults page
   and suggests what to try first. It only reads; it changes nothing.

The plugin also registers the Constellation connector. Sign in to it once,
with `/mcp`, before the third command: see [The connector](#the-connector).

A session that is already running does not load a plugin installed during it:
run `/reload-plugins` (or start a new session) between the second command and
the third. To lock the whole team to one release, use the pinned install below
instead.

## What the pack holds

One versioned set of skills that teaches a coding agent how your team works
with Constellation: choosing the organisation, tasks versus issues, the task
lifecycle, the knowledge base, session summaries, review and decisions. The
same skills install in **Claude Code** and in **Codex**.

| Skill                        | What it covers                                                     |
| ---------------------------- | ------------------------------------------------------------------ |
| `start`                      | A first run: connector, organisation, team defaults, what to try   |
| `working-with-constellation` | Start here: organisation, orientation, team defaults, coordinator  |
| `task-lifecycle`             | Search before create, tasks vs issues, claiming, links, follow-ups |
| `consult-the-kb`             | Ask the knowledge base first, cite it, record lessons              |
| `session-summary`            | The one comment a session leaves on its task                       |
| `review-and-decisions`       | Who decides, planning, review, approval                            |

Constellation is where the team's tasks, issues, knowledge base, initiatives
and coordinator live. While the Constellation connector is available, the
skills keep the agent there: it does not search Jira, Linear or GitHub Issues
for the team's work, even when their tools are connected too, unless you ask
for one of them by name or the repository's `AGENTS.md` or skills, or your
team-defaults page, say it holds part of the work.

The pack holds the defaults that are true for every team. Your own conventions
go on your organisation's **Team defaults** wiki page, which the skills read at
the start of each session and which wins where the two differ.

## The connector

The skills drive the Constellation MCP connector: agents reach Constellation
through it, not through the `pt` CLI. Every organisation uses the same hosted
connector, `https://mcp.planetb2b.com/api/mcp`. You sign in to it with your
own Constellation account over OAuth, and the agent then picks one of your
organisations on every call.

### Claude Code: registered by the plugin

Installing the plugin registers the connector: an MCP server named
`constellation`, over HTTP, at that address. Claude Code lists it as
`plugin:constellation:constellation`, and names its tools
`mcp__plugin_constellation_constellation__<tool>`. To sign in, run `/mcp`,
choose that server and pick **Authenticate**. Until you do, `claude mcp list`
shows it as needing authentication and the skills report the connector as not
connected.

If you registered the connector yourself before, this is what happens, as
checked with Claude Code 2.1.332:

- **Your server points at the same address**, under any name and at user,
  project or local scope: Claude Code connects once, with your registration,
  and does not list the plugin's. Sign in to your own server in `/mcp` if you
  have not already. A server in a project's `.mcp.json` counts once you have
  approved it; until then both are listed.
- **Your server is named `constellation` but points elsewhere**: it does not
  replace the plugin's. The two are different servers (`constellation` and
  `plugin:constellation:constellation`), so Claude Code connects to both and
  the agent sees two sets of Constellation tools. Turn one of them off, as
  below.

To use another address, such as a self-hosted or staging connector:

1. Add your own server:
   `claude mcp add --transport http constellation <your url>`. Add
   `--scope user` to use it in every project, or `--scope project` to share it
   through the repository's `.mcp.json`.
2. Turn the plugin's server off: run `/mcp`, choose
   `plugin:constellation:constellation` and disable it. Claude Code records
   this for the current project only, in `disabledMcpServers` in
   `~/.claude.json`, so do it in each project. `claude mcp list` then shows the
   plugin's server as disabled for this project.

Do not disable the whole plugin to do this: that removes the skills too.

### Codex: two commands

Register the connector and sign in once per machine:

```bash
codex mcp add constellation --url https://mcp.planetb2b.com/api/mcp
codex mcp login constellation
```

The commands open the OAuth sign-in. Start a new Codex session afterwards.

Codex 0.162.1 also registers the plugin's server when you add the plugin, as
`constellation`; earlier versions may not. The commands above work either way:
`codex mcp add` writes the same server into your own Codex configuration,
which takes the place of the plugin's under the same name. To use another
address, pass it to `--url` instead: your server replaces the plugin's, and
`codex mcp list` shows only yours.

## Install

`<source>` is where your organisation gets the pack: a git URL, `owner/repo`,
or a local path to a checkout. `<version>` is the release you want, for example
`0.3.1`; each release is a git tag named `constellation@<version>`. Releases
before 0.3.0 were tagged `working-with-constellation@<version>`, the pack's
earlier name.

### Claude Code

```bash
claude plugin marketplace add "<git url>#constellation@<version>" --scope project
claude plugin install constellation@constellation-skills --scope project
```

The `#<tag>` suffix pins the marketplace to that release: Claude Code records
it as the source's `ref` and refuses a tag that does not exist. `--scope
project` records the marketplace and the plugin in the repository's
`.claude/settings.json`, so everyone who opens the repository is offered the
same release. In an interactive Claude Code terminal session, `/plugin` does
the same through a menu; it is not available in a non-interactive run. Either
way, a session that is already running does not load the pack until you reload
it: see [Install during a session](#install-during-a-session).

### Codex

```bash
codex plugin marketplace add <source> --ref constellation@<version>
codex plugin add constellation@constellation-skills
```

`--ref` applies to a git source. A local path is read as it is, so check out
the release tag there first. Codex keeps marketplaces in your own Codex
configuration, not in the repository, which is why the repository also commits
a pin file.

**Codex installs the pack once per machine**, for your user, and every
repository you open with Codex on that machine gets that one version. Each
teammate runs the two commands above on their own machine, and repeats them on
every upgrade.

### Where the plugin is installed

`check-pin.mjs --installed` needs the directory of the installed copy:

- **Claude Code**: `~/.claude/plugins/cache/constellation-skills/constellation/<version>/`.
  `claude plugin list --json` prints the exact `installPath`.
- **Codex**: `~/.codex/plugins/cache/constellation-skills/constellation/<version>/`,
  under `$CODEX_HOME` instead of `~/.codex` when that is set.
  `codex plugin add` prints it as the installed plugin root.

The check leaves out the state Claude Code writes into that directory, so it
passes from inside a session that has the pack loaded: the `.in_use/` folder
and the `.orphaned_at`, `.links_materialized` and
`.claude-directory-proof.json` files at its root. Any other added or changed
file fails it.

### Check that the pack is loaded

```bash
claude plugin list | grep -A3 'constellation@constellation-skills'
codex plugin list | grep 'constellation@constellation-skills'
```

The output must show the version you pinned, and the plugin as enabled: an
installed plugin that is disabled is not loaded. This list is the check. Do not
rely on asking an agent which version it has loaded, since it can read a
version from this README or from the pin without having the pack.

### Install during a session

A session loads its plugins when it starts. Installing the pack while a session
is running, by hand or by asking the agent to run the commands above, writes
the settings but leaves that session without the pack:

- **Claude Code**: run `/reload-plugins` in the session, or start a new
  session. Claude Code prints the same advice after an install.
- **Codex**: start a new session.

An agent cannot do this step for you. It can run the install commands in a
shell, but it cannot run a slash command, reload its own plugins or open a new
session. Asked to "install the skill pack", it should run the commands and then
tell you to reload or start a new session. Until then, none of the pack's
skills can fire, and the pack cannot explain why, because it is not loaded yet.

### Use the skills

You do not have to name a skill. Ask for the work in your own words, such as
"work on ENG-12", "ask the knowledge base what we decided about caching" or
"write the session summary for ENG-12", and the agent picks the matching skill
from its description. Before the first Constellation call of a session it
should load `working-with-constellation`. Ask to "get started" or run
`/constellation:start` for a first run.

To call a skill by name in Claude Code, use the plugin's namespace:
`/constellation:task-lifecycle`, or ask "use the task-lifecycle
skill". If no skill loads, check first that the pack is loaded (above), then
that the session was started or reloaded after the install.

In a repository with skills of its own, a step that both cover uses the
repository's skill, under the same name as a pack skill or another. Every pack
skill says so in its description (`start`'s leads with it), and says how to
tell the two apart: the pack's skills are listed as `constellation:<name>`, and
a skill listed without that prefix is the repository's own, even when it does
not mention Constellation. So in a repository that keeps its own
`consult-the-kb`, "ask the knowledge base" loads the repository's, and a
`session-summary-comment` beside the pack's `session-summary` is used for the
summary. `working-with-constellation` § 7 says the same in full. Either way,
call the pack's by its namespaced name, as above, when you want it.

### Keep `AGENTS.md` working without the pack

An agent that opens the repository without the pack installed still reads
`AGENTS.md`. Write it so it holds on its own: state there the rules the
repository depends on, or say plainly that the pack is required and how to
install it. Do not rely on pointers to skills an agent may not have.

### Pin the version in the repository

Commit `.constellation/skill-pack.json` so a readiness check, and every
teammate, can see which release the repository expects:

```json
{
  "pack": "constellation",
  "version": "0.3.1",
  "commit": "<the release tag's 40-character commit>",
  "treeDigest": "<the release's treeDigest>",
  "teamDefaults": { "spaceSlug": "<space>", "page": "team-defaults" }
}
```

Record at least one of `commit` and `treeDigest`: a version alone names a tag,
and a tag can move. `teamDefaults` is optional; it names your team-defaults
page when that is not the one titled **Team defaults** in your default wiki
space.

## Org-wide install

With many repositories, install the pack once for the whole organisation
instead of once per repository. Each repository then keeps only its
`AGENTS.md` section and its pin file, and the pin check compares the pin with
the version each machine has installed.

### Claude Code: managed settings

An administrator puts three keys in Claude Code's managed settings, either as
server-managed settings (claude.ai, **Organization settings → Claude Code →
Managed settings**; an Owner, on a Team or Enterprise plan) or in a
`managed-settings.json` file or MDM profile on each machine:

```json
{
  "extraKnownMarketplaces": {
    "constellation-skills": {
      "source": {
        "source": "github",
        "repo": "Planet-B2B/constellation-skills",
        "ref": "constellation@<version>"
      },
      "autoUpdate": false
    }
  },
  "enabledPlugins": {
    "constellation@constellation-skills": true
  },
  "strictKnownMarketplaces": [
    {
      "source": "github",
      "repo": "Planet-B2B/constellation-skills",
      "ref": "constellation@<version>"
    }
  ]
}
```

- `extraKnownMarketplaces` registers the marketplace pinned to a release tag.
  `autoUpdate: false` keeps every machine on that tag until the administrator
  changes it, and a user cannot turn auto-update on.
- `enabledPlugins` installs and enables the plugin at each user's next
  session. Managed settings rank above every other scope, so a user cannot
  turn the plugin off.
- `strictKnownMarketplaces` is optional: it allows only the marketplace
  sources it lists, so it also blocks every other marketplace your users rely
  on unless you list it too. Matching is exact, so its `ref` names the same
  tag, and an upgrade changes both. Once any allowlist is set, plugins from a
  skills directory stop loading unless it also lists
  `{ "source": "skills-dir" }`.

The file lives at `/Library/Application Support/ClaudeCode/managed-settings.json`
on macOS, `/etc/claude-code/managed-settings.json` on Linux and WSL, and
`C:\Program Files\ClaudeCode\managed-settings.json` on Windows. By default a
machine applies one administrator source only, in this order: server-managed
settings, then MDM, then the file. If server-managed settings deliver any key
at all, the plugin keys in an MDM profile or a file on that machine are
ignored, unless `managedSourcesBehavior` is set to `"merge"`.

To upgrade, change the tag in both places and the version in each
repository's pin file.

### Codex: a default, not a rule

Codex has no managed setting that forces a plugin on. An administrator can
ship the marketplace and the plugin as managed defaults, which each user
starts from and can change, and can restrict the marketplace sources Codex
accepts in `requirements.toml` (`[marketplaces]` with
`restrict_to_allowed_sources`), which is enforced. Codex plugins do not run in
the Codex IDE extension. So for Codex the pin check below stays the guard: run
it in each repository with `--installed`.

### Keep the pack a plugin

Install the pack only as the `constellation` plugin. Do not copy its skills
into a user's or the organisation's skills folder, such as `~/.claude/skills/`
or `/etc/codex/skills`: a copy there answers to the short name, such as
`task-lifecycle`, and Claude Code ranks a personal or enterprise skill above a
repository's skill of the same name, so the copy would win over the repository
skills the pack is written to give way to. Do not upload them as standalone
organisation skills either: they would reach every repository outside the
plugin's namespace and its pinned version, which the pin check cannot see.

## Upgrade

1. Change `version` (and `commit`, `treeDigest`) in
   `.constellation/skill-pack.json`, and commit it.
2. Claude Code: re-add the marketplace with the new `#<tag>` and
   `--scope project`, then run
   `claude plugin update constellation@constellation-skills --scope project`.
3. Codex: remove the marketplace and add it again with the new `--ref` (Codex
   refuses to re-add a marketplace from a different ref), then add the plugin
   again: `codex plugin marketplace remove constellation-skills`,
   `codex plugin marketplace add <source> --ref constellation@<version>`,
   `codex plugin add constellation@constellation-skills`.

The pin's version bump is the whole decision; steps 2 and 3 bring each
machine in line with it, and the pin check below flags any that has not.

## Upgrading from working-with-constellation

Before 0.3.0 the plugin was named `working-with-constellation` and the
marketplace `constellation`. Both were renamed: the plugin is now
`constellation` and the marketplace `constellation-skills`, so skills are
called as `/constellation:<skill>`. The skills themselves keep their names.
To move:

1. Uninstall the old plugin and remove the old marketplace. In a Claude Code
   session: `/plugin uninstall working-with-constellation@constellation`, then
   `/plugin marketplace remove constellation`. In a shell:
   `claude plugin uninstall working-with-constellation@constellation`, then
   `claude plugin marketplace remove constellation` (add `--scope project` to
   both if you installed it that way).
2. Add the marketplace again:
   `/plugin marketplace add Planet-B2B/constellation-skills`, or for a pinned
   install `claude plugin marketplace add "<git url>#constellation@<version>" --scope project`.
3. Install the plugin: `/plugin install constellation@constellation-skills`,
   or `claude plugin install constellation@constellation-skills --scope project`.
4. Update `.constellation/skill-pack.json`: set `"pack"` to `"constellation"`,
   `version` to the release (`0.3.1` or later), and `commit` and `treeDigest`
   to that release's. Commit it.
5. Reload: `/reload-plugins` in Claude Code, or start a new session.

Codex: `codex plugin remove working-with-constellation@constellation`, then
`codex plugin marketplace remove constellation`, then
`codex plugin marketplace add <source> --ref constellation@<version>` and
`codex plugin add constellation@constellation-skills`, then start a new
session.

A pin that still names `working-with-constellation` keeps working with
`check-pin.mjs`: it is verified against the earlier name's tags and reported as
stale until you move it.

## Check the pin

```bash
node <plugin dir>/scripts/check-pin.mjs --repo . --source <source>
node <plugin dir>/scripts/check-pin.mjs --repo . --source <source> --installed <installed plugin dir>
node <plugin dir>/scripts/check-pin.mjs --repo . --latest 0.3.1
```

With `--source`, the latest release is the highest `constellation@<semver>`
tag the source carries, and a pinned `commit` must be the commit of the pinned
version's tag. A pin under the earlier name, `working-with-constellation`, is
checked against that name's tags and always reported stale. `--latest` names the
latest version by hand, and `--marketplace` reads it from a checkout of the
newest release.

Each check prints `pass`, `fail` or `unknown` with its evidence. The exit code
is 0 when all pass, 1 when any fails, and 2 when none fails but one is unknown.
A pin older than the latest release is a `fail`.

## Verify a release

Each release also ships as `constellation-<version>.tar.gz` with a
`.sha256` file and a `manifest.json` that lists every file's SHA-256 and the
pack's `treeDigest`. To check a copy you have:

```bash
node scripts/tree-digest.mjs <plugin dir> --exclude manifest.json
```

The printed digest must equal the release's `treeDigest`. This compares a
release copy. For an installed copy, run `check-pin.mjs --installed`, which
also leaves out the state Claude Code writes there.
