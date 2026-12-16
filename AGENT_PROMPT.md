# Ask your coding agent to install the Constellation skill pack

These prompts install the Constellation skill pack and connect your coding
agent to Constellation, without you typing the install commands. Paste the one
for your agent into a session opened in your repository. The agent needs a
terminal and network access.

Two steps stay yours, because no agent can do them:

- **Sign in.** The connector signs you in with your own Constellation account
  in your browser, and only you can approve it. In Codex the agent can start
  the sign-in for you; in Claude Code you start it yourself, with `/mcp`.
- **Load the pack.** A session loads its plugins when it starts, so the pack
  is not active in the session that installs it. In Claude Code you run
  `/reload-plugins`; in Codex you start a new session.

These prompts install the pack on your machine. Claude Code's cloud sessions,
which run in a container hosted by Anthropic, do not see that install: they
get the pack from your organisation's server-managed settings or from your
own claude.ai account, steps a person takes in claude.ai. The README's section
"Two places: this machine and cloud sessions" says how. So paste the Claude
Code prompt into a session on your machine: in a cloud session, the agent
installs nothing and tells you those two steps instead.

## What the agent may do

Pasting a prompt authorises the agent to do what it lists, and nothing more.

The agent may, without asking:

- run checks that change nothing: whether it runs in a cloud session, its own
  version, the marketplaces, plugins and MCP servers already installed (listing MCP servers starts each one to
  check it), and the release tags of this repository (`git ls-remote`);
- read where the marketplace is declared and the pack enabled: only the
  `extraKnownMarketplaces` key and the `constellation@constellation-skills`
  entry of `enabledPlugins` in Claude Code's settings files, never the rest
  of them;
- run the install commands the prompt names, for the agent it is, when
  nothing is installed yet. In Claude Code that includes the one install at
  user scope for a pack so far installed only for single repositories, at
  the release this machine already has: it adds an install and changes none;
- in Codex, start the connector's sign-in, which opens your browser for you
  to approve.

Where a sandbox blocks one of these commands, for example because it needs
network access or writes your own configuration, the agent asks you to
approve that command; the approval is yours to give.

The agent must ask you first before it:

- changes, re-enables, re-points or removes a marketplace, plugin or MCP
  server that was already there;
- writes any file in your repository, such as the pin file
  `.constellation/skill-pack.json`. The install commands write your own
  settings, never the repository's;
- uses another address for the connector than
  `https://mcp.planetb2b.com/api/mcp`;
- reads or writes anything in Constellation once it is connected.

The agent must never:

- type, ask for, store or print a password, token or one-time code;
- approve the sign-in or a consent screen for you;
- commit, push or open a pull request;
- copy the pack's skills into a skills folder instead of installing the
  plugin;
- in Claude Code, install the pack at project or local scope, or turn it on
  with `claude plugin enable`: the pack is installed once per machine, at
  user scope;
- edit Claude Code's or Codex's settings files by hand to get around a refusal.

## Claude Code

Copy and paste:

```text
Install the Constellation skill pack on this machine, following the section
"Claude Code" of
https://raw.githubusercontent.com/Planet-B2B/constellation-skills/main/AGENT_PROMPT.md
within the limits that page sets. The pack is installed once per machine, at
user scope, and every repository I open in Claude Code here gets it.

1. Run `echo "$CLAUDE_CODE_REMOTE"`. If it prints `true`, this is a cloud
   session, which does not keep a machine's install: install nothing, and
   tell me that the pack reaches my cloud sessions in one of two ways, both
   done in claude.ai by a person. a) My organisation's Owner adds it to the
   server-managed settings (Organization settings, Claude Code, Managed
   settings), with the keys in the README's "Claude Code: managed settings"
   section, which also covers members' machines signed in with the
   organisation's account; this is the way for an organisation. b) I add the plugin to my own claude.ai account at
   https://claude.ai/customize/plugins and start a new cloud session. Then
   stop. Otherwise, run `claude --version`,
   `claude plugin marketplace list --json` and `claude plugin list --json`.
   To see where the `constellation-skills` marketplace
   is declared and the pack enabled, read only the `extraKnownMarketplaces`
   key and the `constellation@constellation-skills` entry of
   `enabledPlugins` in this repository's `.claude/settings.json` and
   `.claude/settings.local.json` and in my `~/.claude/settings.json` (under
   `$CLAUDE_CONFIG_DIR` when that is set). Then take the first case that fits, and tell me which one:
   a) The pack is installed and enabled for every repository on this
      machine: `constellation@constellation-skills` at user or managed
      scope, and the marketplace points at the constellation-skills
      repository (https://github.com/Planet-B2B/constellation-skills.git, or
      `Planet-B2B/constellation-skills` on GitHub) with a
      `constellation@<version>` tag. Tell me its version and scope and skip
      to step 4. Any other source, such as `constellation@synced` from my
      claude.ai account, which no tag pins, is case d. If the list also
      shows it at project or local scope, tell me each of those records:
      they are left over from an install for one repository, and step 5
      says what to do with them.
   b) It is installed only at project or local scope, for this repository
      or another one (the record's `projectPath`), and the marketplace
      points at https://github.com/Planet-B2B/constellation-skills.git with
      a `constellation@<version>` tag. In another repository it is listed as
      disabled, because it was installed for one repository only. Do not
      run `claude plugin enable` and do not install another copy at project
      or local scope. Tell me each record's scope, version, whether it is
      enabled and its `projectPath`, and the marketplace's tag. If the
      records name more than one version, or their version is not the
      marketplace tag's, stop: which release to keep is my decision.
      Otherwise take the marketplace's tag as `<version>`, the release this
      machine already has, tell me that step 3 installs it once at user
      scope, and go on with step 2.
   c) Neither the plugin nor the marketplace is there: go on with step 2.
      If only the marketplace is there, declared from
      https://github.com/Planet-B2B/constellation-skills.git with a
      `constellation@<version>` tag, take that tag as `<version>`.
   d) Anything else, for example the plugin disabled at user scope, or the
      marketplace from another source or with no tag: tell me what you
      found, the version, the scope, whether it is enabled and where the
      marketplace points. Then stop: changing an existing install is my
      decision, and the "Installing again" and "Upgrade" sections of the
      README say how.
2. Find the latest release: run
   `git ls-remote --tags https://github.com/Planet-B2B/constellation-skills.git`
   and take the highest `constellation@<version>` tag, ignoring any tag with
   a suffix after the version, such as `-rc.1`. Tell me the version. When
   step 1 took a tag as `<version>`, keep it: when the latest release is
   newer, tell me both, because upgrading is my decision and the README's
   "Upgrade" section says how. Otherwise `<version>` is the latest release.
3. Run:
   claude plugin marketplace add "https://github.com/Planet-B2B/constellation-skills.git#constellation@<version>" --scope user
   claude plugin install constellation@constellation-skills --scope user
   Both commands write my own Claude Code settings, not this repository.
   When this machine already has the marketplace at that tag, the first
   prints that it is already on disk, declared in user settings: that is
   expected, so tell me it was already there. If the first command fails with
   `Cannot add marketplace "constellation-skills": its source doesn't match its extraKnownMarketplaces entry in user or managed settings`,
   my user or managed settings already declare the marketplace from another
   source: tell me and stop. Then run `claude plugin list --json` and check
   that the plugin is listed at user scope, enabled, at `<version>`.
4. Run `claude mcp list` and find the Constellation connector: a server at
   https://mcp.planetb2b.com/api/mcp, listed as
   `plugin:constellation:constellation` or under a name I gave it. Check
   first for one under a name I gave it, not listed as disabled: that server
   of mine duplicates the plugin's and hides it wherever mine loads (every
   repository at user scope, one at project or local scope), so the
   plugin's entry is not listed at all. Tell me its name and scope
   (`claude mcp get <name>`) and the command that removes it,
   `claude mcp remove <name> --scope <scope>`, then `/reload-plugins`. At
   project scope, say that the removal changes the repository's `.mcp.json`,
   which my team shares. Do not remove it yourself. Otherwise, tell me
   whether the plugin's entry is connected or needs authentication; if it
   is missing, disabled or failing, tell me and stop: re-enabling or
   changing it is my decision. A server of mine named `constellation` at another
   address does not replace the plugin's: if there is one, tell me, and ask
   before changing it. Never add the connector with `claude mcp add`: the
   plugin registers it.
5. If the pack is still recorded at project or local scope (cases a and b),
   and step 3 or case a shows it installed at user scope, those records are
   no longer needed, and keeping them leaves two installs of the pack on this
   machine. Removing them is my decision: ask me, with these answers.
   a) (recommended) Remove them now, so this machine has one install: in
      each record's `projectPath`, run
      `claude plugin uninstall constellation@constellation-skills --scope project`
      (`--scope local` for a local record). Before removing any
      marketplace, check that my `~/.claude/settings.json` (under
      `$CLAUDE_CONFIG_DIR` when that is set) declares `constellation-skills`
      in `extraKnownMarketplaces`, or that the pack is installed at managed
      scope. If neither holds, remove no marketplace, and tell me why:
      removing the last place that declares it would uninstall the pack at
      user scope too. Otherwise, for each of that repository's
      `.claude/settings.json` and `.claude/settings.local.json` whose
      `extraKnownMarketplaces` key declares `constellation-skills`, run
      `claude plugin marketplace remove constellation-skills` there, with
      `--scope project` or `--scope local` respectively. Where neither file
      declares it, there is no marketplace to remove there: the plugin and
      the marketplace can be declared at different scopes, and Claude Code
      refuses to remove a marketplace from a scope that does not declare it.
      Then run `claude plugin list --json` again to check that only the
      user-scope install is left. If a `projectPath` no longer exists, tell
      me and leave that record. Each command edits that repository's
      `.claude/settings.json` or `.claude/settings.local.json`; when the
      file is committed, the change is mine to commit.
   b) Defer: leave them. The pack loads from the user-scope install in every
      repository meanwhile, and the README's "Installing again" says how to
      remove them later.
   Never remove them before the user-scope install is listed: removing the
   marketplace from the last place that declares it uninstalls the pack.
6. Stop and tell me, in this order, what is left for me to do, leaving out
   a step that does not apply:
   - if you installed the pack in step 3, run `/reload-plugins` in this
     session, so it loads the pack;
   - if step 4 found a server of mine that duplicates the plugin's: run the
     command that removes it, then `/reload-plugins`. Do not sign in to that
     server;
   - if the plugin's server, `plugin:constellation:constellation`, needs
     authentication (after that removal, too, if it asks): run `/mcp`,
     choose it and pick Authenticate, then approve the sign-in in the
     browser with my Constellation account;
   - then ask you to "get started with Constellation", which runs the pack's
     `start` skill: it checks the connector, settles my organisation, reads
     my team's defaults page and suggests what to try first;
   - if this repository's `.claude/settings.json` declares the marketplace
     or enables the plugin, from an install made for one repository: the
     pack no longer needs those keys, and removing them from a committed
     file is my decision, with my team;
   - if I also use Claude Code's cloud sessions: this install covers the
     sessions on this machine only. My organisation's Owner adds the pack
     to the server-managed settings, which is the way for an organisation,
     or I add the plugin to my claude.ai account at
     https://claude.ai/customize/plugins. The README's section "Two places:
     this machine and cloud sessions" says how.

Do not commit, push or open a pull request. Never ask me for a password or a
token. If a command fails, show me its output and stop.
```

The pack is installed once per machine, at user scope: every repository you
open in Claude Code on this machine gets that one version, and the install
writes nothing to a repository. To record which release a repository
expects, commit the pin file described below. A user-scope install does not
reach cloud sessions: the README's "Two places" section says how they get the
pack.

## Codex

Copy and paste:

```text
Install the Constellation skill pack for me in Codex, following the section
"Codex" of
https://raw.githubusercontent.com/Planet-B2B/constellation-skills/main/AGENT_PROMPT.md
within the limits that page sets.

1. Run `codex --version` and `codex mcp list`, and read the
   `[marketplaces.constellation-skills]` and
   `[plugins."constellation@constellation-skills"]` entries of my Codex
   `config.toml` (in `$CODEX_HOME`, or `~/.codex`), if there are any. Tell me
   what you found. If the marketplace or the plugin is already there, or the
   plugin is disabled, ask me before changing it. If I agree to change the
   marketplace's release, first run
   `codex plugin marketplace remove constellation-skills`: Codex refuses to
   add the same marketplace again from another release.
2. Find the latest release: run
   `git ls-remote --tags https://github.com/Planet-B2B/constellation-skills.git`
   and take the highest `constellation@<version>` tag, ignoring any tag with
   a suffix after the version, such as `-rc.1`. Tell me the version.
   It needs network access: ask me to approve it if your sandbox blocks it.
3. Run:
   codex plugin marketplace add Planet-B2B/constellation-skills --ref constellation@<version>
   codex plugin add constellation@constellation-skills
   These write my own Codex configuration, not this repository, and need
   network access: ask me to approve them if your sandbox blocks them. If
   Codex says the marketplace is already added, tell me which release I
   have and ask me before changing it.
4. Read this repository's `.codex/config.toml`, if it has one, then run
   `codex mcp list`. Adding the plugin registers the connector as
   `constellation`, at https://mcp.planetb2b.com/api/mcp. If either defines
   `constellation` at another address or disabled, tell me what you found
   and stop: it is not the shared connector, or it is switched off, and
   changing it is my decision; the README's Codex quick start says how. If
   it is not listed, run:
   codex mcp add constellation --url https://mcp.planetb2b.com/api/mcp
5. If the connector shows `Not logged in`, run
   `codex mcp login constellation`. It needs network access, writes my own
   Codex configuration and waits for my browser, so ask me to approve it if
   your sandbox blocks it, and give it several minutes. It opens my browser
   or prints a link: tell me to sign in with my Constellation account and
   approve the connection, and wait until the command finishes. If you cannot
   run it, or it is stopped before I approve, tell me to run
   `codex mcp login constellation` in a terminal myself. Then run
   `codex mcp list` again and tell me what it shows.
6. Stop and tell me what is left for me to do: start a new Codex session in
   this repository, so it loads the pack and the connector, and ask it to
   "get started with Constellation". That runs the pack's `start` skill: it
   checks the connector, settles my organisation, reads my team's defaults
   page and suggests what to try first. If that session still reports
   "authentication required", its session has ended, for example because a
   second Codex process renewed it with an old copy more than a minute after
   another process already had, or my access was revoked. If it was
   not revoked, I run `codex mcp login constellation` again myself. If it
   was, or I was told it was, I ask whoever manages my organisation's access
   before signing in again.

Do not commit, push or open a pull request. Never ask me for a password or a
token. If a command fails, show me its output and stop.
```

Codex installs the pack once per machine, for your user, and every repository
you open with Codex on that machine gets that one version.

## Your organisation

The first Constellation session settles which organisation the agent works
in. If your account belongs to more than one, the agent lists them and asks
you to choose; it never picks one for you. It then looks for your
organisation's **Team defaults** wiki page, which holds your own conventions
and wins where it differs from the pack.

## Pin the release for your team

Once the pack works, you can ask the agent:

```text
Write .constellation/skill-pack.json for the Constellation skill pack release
installed here, as the README of
https://github.com/Planet-B2B/constellation-skills describes under "Pin the
version in the repository", with the release tag's commit. Show me the file
and do not commit it.
```

## Send feedback

```text
Draft feedback on the Constellation skill pack for the
Planet-B2B/constellation-skills repository: what I tried, what happened, what I
expected, my agent and its version, and the pack version. Leave out
credentials, organisation names and ids, private URLs, source code and
personal data. Show me the draft and ask me before opening a GitHub issue.
```
