<p align="center">
  <img src="assets/constellation-mark.svg" width="96" height="96" alt="Constellation mark">
</p>

<h1 align="center">Constellation skill pack</h1>

<p align="center">Teach your coding agent how your team works with Constellation.</p>

Constellation is where a team keeps its tasks, issues, knowledge base,
initiatives and planning coordinator, with coding agents working beside
people. This pack teaches your agent, in **Claude Code** or **Codex**, to work
there the way a careful teammate would: choose the right organisation, search
before filing, claim and finish tasks, ask the knowledge base before writing
code, leave one useful summary when it hands work over, and ask a person when
a decision is theirs. It is one versioned plugin that also connects the agent
to Constellation, and your team's own conventions live on a wiki page the
agent reads at the start of every session. New to Constellation? Start with
the [agent starter kit][docs-starter-kit].

## Ask your coding agent

You do not need to type the install commands. Paste this into Claude Code or
Codex, in a session opened in your repository:

> Fetch
> https://raw.githubusercontent.com/Planet-B2B/constellation-skills/main/AGENT_PROMPT.md
> with curl and read it in full; ask me to approve it if your sandbox blocks
> network access. Then install the Constellation skill pack and connect it,
> following the section for your agent, within the limits that page sets.
> Tell me what is left for me to do when you stop.

The full prompts are in [AGENT_PROMPT.md](AGENT_PROMPT.md), one for Claude
Code and one for Codex, with what the agent may and may not do without asking.
Two steps stay yours: you sign in, in your browser with your own
Constellation account (in Claude Code you start it with `/mcp`), and you load
the pack, with `/reload-plugins` in Claude Code or a new Codex session.

## Quick start

Both paths install the pack and connect your agent to the hosted Constellation
connector, `https://mcp.planetb2b.com/api/mcp`. Signing in to it is a step of
its own: the pack registers the connector, but only you can sign in.

### Claude Code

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

Installed the pack before, for this or another repository? The commands can run
again, but adding the marketplace from another source or release is either
refused or moves the marketplace you already have to the new release,
depending on where it is declared: check first, as
[Installing again](#installing-again) says.

### Codex

In a terminal:

1. Install the pack, once for your user, on this machine:

   ```bash
   codex plugin marketplace add Planet-B2B/constellation-skills
   codex plugin add constellation@constellation-skills
   ```

   If you added the marketplace before, see
   [Installing again](#installing-again) first.

2. Check the connector before you sign in. First, if the repository where
   you will use Codex has a `.codex/config.toml` that defines a
   `constellation` server, and that server is disabled or at another address
   than `https://mcp.planetb2b.com/api/mcp`, do not sign in: ask whoever
   maintains that file. Codex uses that server in place of the plugin's once
   you trust the repository, and `codex mcp remove` cannot change it. Then,
   from that repository, list your servers. Adding the plugin also registers
   the connector as an MCP server named `constellation` (Codex 0.140.0 and
   later):

   ```bash
   codex mcp list
   ```

   Go on only when `constellation` is listed, enabled, with exactly the
   address `https://mcp.planetb2b.com/api/mcp`, or with an address you chose
   on purpose (see [Codex: sign in](#codex-sign-in)). If it is not listed,
   add it yourself with
   `codex mcp add constellation --url https://mcp.planetb2b.com/api/mcp`. If
   it shows another address or is disabled, a `constellation` server in your
   own Codex configuration is taking the place of the plugin's: unless you
   set it up that way on purpose, remove it with
   `codex mcp remove constellation` and check again. If it is still disabled
   or at another address, do not sign in: ask whoever set up your Codex
   configuration.

3. Sign in:

   ```bash
   codex mcp login constellation
   ```

   It opens your browser, or prints a link to open, where you sign in with
   your Constellation account and approve the connection. **Without this
   step the agent has no Constellation tools**: Codex reports the server as
   unavailable, "authentication required", and the skills cannot reach your
   organisation. If you belong to several organisations, sign in while your
   home organisation is the active one; the sign-in page tells you when it is
   not.

Then check that the connector answers, with one tool call:

```bash
codex exec --skip-git-repo-check --sandbox read-only "Call the Constellation tool list_organisations and say how many organisations it returned."
```

It should report at least one organisation. Start a new Codex session to use
the skills; to begin, ask it to "get started with Constellation". If the check
says that authentication is required although you signed in, see
[Codex: sign in](#codex-sign-in).

## Learn more

- [Agent starter kit][docs-starter-kit]: connect Claude, ChatGPT, Claude Code
  or Codex to Constellation, and scaffold a coordinator, skills and MCP wiring
  into your own repository.
- [Agent onboarding kit][docs-onboarding-kit]: hand your coding agent a
  versioned kit that readies an existing repository for agentic development,
  and optionally wires it to Constellation and this pack.
- [Onboard a new organisation][docs-onboard-organisation]: take a new
  organisation from creation to a connected repository and an agent-ready
  team.

## Feedback

Tell us what worked, what did not and what you expected: open an
[issue](https://github.com/Planet-B2B/constellation-skills/issues/new) in this
repository. Name your agent and its version and the pack version, and leave
out credentials, organisation names and ids, private URLs and source code. Ask
your agent to draft it with the feedback prompt in
[AGENT_PROMPT.md](AGENT_PROMPT.md#send-feedback); it shows you the draft
before opening anything.

If the pack is useful to you, star the repository so other teams can find it.

[docs-starter-kit]: https://docs.planetb2b.com/getting-started/agent-starter-kit
[docs-onboarding-kit]: https://docs.planetb2b.com/getting-started/agent-onboarding-kit
[docs-onboard-organisation]: https://docs.planetb2b.com/product/onboard-a-new-organisation

---

The rest of this page is the reference: what the pack holds, the connector,
pinned and org-wide installs, upgrades and checks.

## What the pack holds

One versioned set of skills that teaches a coding agent how your team works
with Constellation: choosing the organisation, tasks versus issues, the task
lifecycle, the knowledge base, session summaries, review and decisions. The
same skills install in **Claude Code** and in **Codex**.

| Skill                        | What it covers                                                           |
| ---------------------------- | ------------------------------------------------------------------------ |
| `start`                      | A first run: connector, organisation, team defaults, what to try         |
| `working-with-constellation` | Start here: organisation, orientation, team defaults, coordinator        |
| `task-lifecycle`             | Search before create, tasks vs issues, claiming, links, follow-ups       |
| `consult-the-kb`             | Ask the knowledge base first, cite it, record lessons                    |
| `session-summary`            | The one comment a session leaves on its task                             |
| `review-and-decisions`       | Who decides, planning, review, approval                                  |
| `claude-projects`            | Running an initiative from a Claude project: threads, tasks, local steps |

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

### Codex: sign in

Adding the plugin registers the connector as `constellation`: Codex 0.140.0 to
0.175.0 were checked, and earlier versions were not. Sign in once per machine:

```bash
codex mcp login constellation
```

The command opens the OAuth sign-in in your browser. Start a new Codex session
afterwards. Until you sign in, `codex mcp list` shows the server as
`Not logged in`, and a session that starts reports it as unavailable,
"authentication required; sign in to the MCP server", with no Constellation
tools.

`codex mcp list` showing `OAuth` means a sign-in is stored, not that it still
works. The connector renews a working sign-in by itself, but a session can
end, for example when a second Codex process renews with an old copy of the
sign-in more than a minute after another process has already renewed it, or
when your access is revoked; a session then reports "authentication
required". If your access was not revoked, sign in again with
`codex mcp login constellation`. If it was, or you are told it was, do not
sign in again: ask the person who manages your organisation's access first.

If your Codex does not list `constellation` after you add the plugin, register
the connector yourself, then sign in:

```bash
codex mcp add constellation --url https://mcp.planetb2b.com/api/mcp
codex mcp login constellation
```

`codex mcp add` writes the server into your own Codex configuration, which
takes the place of the plugin's under the same name. To use another address,
such as a self-hosted or staging connector, pass it to `--url` instead: your
server replaces the plugin's, and `codex mcp list` shows only yours.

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

If this machine already has the `constellation-skills` marketplace, from the
quick start or from another repository, check it before you run the first
command: see [Installing again](#installing-again).

### Codex

```bash
codex plugin marketplace add <source> --ref constellation@<version>
codex plugin add constellation@constellation-skills
```

Then check the connector and sign in: steps 2 and 3 of the Codex
[quick start](#quick-start). From release 0.5.0 on, the plugin registers the
connector; a release before 0.5.0 registers none, so step 2 finds it not
listed and you add it there.

`--ref` applies to a git source. A local path is read as it is, so check out
the release tag there first. Codex keeps marketplaces in your own Codex
configuration, not in the repository, which is why the repository also
commits a pin file.

**Codex installs the pack once per machine**, for your user, and every
repository you open with Codex on that machine gets that one version. Each
teammate runs the commands above on their own machine, and repeats the
install commands on every upgrade.

### Installing again

The install commands can run more than once on a machine. Before you add the
marketplace, check whether it is already registered, take the branch that
matches what you find, and say which one you took. Adding it again from
another source or release is either refused or moves the marketplace you
already have.

**Claude Code.** List the marketplaces:

```bash
claude plugin marketplace list --json
```

Find the entry named `constellation-skills`. Compare its source with the one
you are about to add: `Planet-B2B/constellation-skills` is listed as
`"source": "github"` with that `repo`, a git URL as `"source": "git"` with
that `url`, and a `#<tag>` suffix as its `ref`. The list does not show where
the entry is declared. To see that, look for `constellation-skills` under
`extraKnownMarketplaces` in:

- the repository's `.claude/settings.json` (project scope);
- its `.claude/settings.local.json` (local scope);
- your own `~/.claude/settings.json` (user scope), under `$CLAUDE_CONFIG_DIR`
  instead of `~/.claude` when that is set.

An administrator can also declare it in managed settings.

1. **No entry: add it.** Run the install commands as written. This includes a
   repository whose committed `.claude/settings.json` already declares the
   marketplace from the same source and tag you are adding, on a machine that
   has not added it yet: the list is empty there, and installing the plugin
   before the add fails. If that committed entry names another source or tag,
   the add would move it: follow branch 3 instead.
2. **The same source and the same tag: skip the add.** The marketplace is
   already registered, so go on with `claude plugin install`. Running the add
   anyway changes nothing. It prints
   `Marketplace 'constellation-skills' already on disk — declared in <scope> settings`,
   and installing a plugin that is already installed says so.
3. **Another source or another tag: do not add it again.** What follows
   depends on where the entry is declared.
   - **In your user settings, or in managed settings**, the add is refused,
     whether you add it at user, project or local scope. Claude Code 2.1.332
     and 2.1.339 answer:

     ```text
     Cannot add marketplace "constellation-skills": its source doesn't match its extraKnownMarketplaces entry in user or managed settings; add it from the source that entry lists, or change the entry.
     ```

     This is what you meet when you ran the quick start once, for any
     repository, and now run the pinned install. You have two options:
     - Install the plugin from the marketplace you already have, with
       `claude plugin install constellation@constellation-skills --scope project`.
       You get the release that source carries: check it with
       `claude plugin list`.
     - To pin this repository, first remove your user entry with
       `claude plugin marketplace remove constellation-skills --scope user`,
       then run the pinned install. This also uninstalls the plugin you
       installed at user scope from that marketplace, for every repository on
       this machine, so it is your decision, not your agent's.

     An entry in managed settings belongs to your administrator: leave it
     alone, and see [Org-wide install](#org-wide-install).

   - **In a repository's own settings**, the add is accepted and moves the
     marketplace to the new source or tag. Do that only to upgrade, and
     follow [Upgrade](#upgrade). Claude Code keeps one copy of the
     marketplace on a machine, and says that plugins already installed from
     it then update from the new source.

**Codex.** Read the `[marketplaces.constellation-skills]` entry of your Codex
`config.toml`, in `$CODEX_HOME` or `~/.codex`. Its `source` is the address and
its `ref` is the release, when there is one.

1. **No entry: add it.**
2. **The same source and the same `ref`: skip the add.** Running it anyway
   prints ``Marketplace `constellation-skills` is already added from <source>``
   and changes nothing. `codex plugin add` can also run again.
3. **Another source or another `ref`.** Codex 0.162.1 refuses the add:

   ```text
   Error: marketplace 'constellation-skills' is already added from a different source; remove it before adding this source
   ```

   Moving it is an upgrade, and it changes every repository you open with
   Codex on this machine: follow step 3 of [Upgrade](#upgrade), which removes
   the marketplace first.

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
   If the add is refused because your user or managed settings declare the
   marketplace, see [Installing again](#installing-again).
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
