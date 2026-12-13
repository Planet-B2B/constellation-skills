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

## What the agent may do

Pasting a prompt authorises the agent to do what it lists, and nothing more.

The agent may, without asking:

- run checks that change nothing: its own version, the marketplaces, plugins
  and MCP servers already installed (listing MCP servers starts each one to
  check it), and the release tags of this repository (`git ls-remote`);
- read where the marketplace is declared: only the `extraKnownMarketplaces`
  key of Claude Code's settings files, never the rest of them;
- run the install commands the prompt names, for the agent it is, when
  nothing is installed yet;
- in Codex, start the connector's sign-in, which opens your browser for you
  to approve.

Where a sandbox blocks one of these commands, for example because it needs
network access or writes your own configuration, the agent asks you to
approve that command; the approval is yours to give.

The agent must ask you first before it:

- changes, re-enables, re-points or removes a marketplace, plugin or MCP
  server that was already there;
- writes any file in your repository beyond what the install command writes
  (for Claude Code, `.claude/settings.json`), such as the pin file
  `.constellation/skill-pack.json`;
- uses another address for the connector than
  `https://mcp.planetb2b.com/api/mcp`;
- reads or writes anything in Constellation once it is connected.

The agent must never:

- type, ask for, store or print a password, token or one-time code;
- approve the sign-in or a consent screen for you;
- commit, push or open a pull request;
- copy the pack's skills into a skills folder instead of installing the
  plugin;
- edit Claude Code's or Codex's settings files by hand to get around a refusal.

## Claude Code

Copy and paste:

```text
Install the Constellation skill pack for this repository, following the
section "Claude Code" of
https://raw.githubusercontent.com/Planet-B2B/constellation-skills/main/AGENT_PROMPT.md
within the limits that page sets.

1. Run `claude --version`, `claude plugin marketplace list --json` and
   `claude plugin list`. To see where the `constellation-skills` marketplace
   is declared, read only the `extraKnownMarketplaces` key in this
   repository's `.claude/settings.json` and `.claude/settings.local.json` and
   in my `~/.claude/settings.json` (under `$CLAUDE_CONFIG_DIR` when that is
   set). If `constellation@constellation-skills` is
   installed and enabled at project scope in this repository, tell me its
   version and skip to step 4. If only the marketplace is there, declared in
   this repository's `.claude/settings.json` from
   https://github.com/Planet-B2B/constellation-skills.git, note its tag and
   go on: step 3 says what to do with it. If the plugin or the marketplace is
   there in any other way (another scope, disabled, or another source), tell
   me what you found: the version, the scope, whether it is enabled and where
   the marketplace points. Then stop: changing an existing install is my
   decision, and the "Installing again" and "Upgrade" sections of the README
   say how.
2. Find the latest release: run
   `git ls-remote --tags https://github.com/Planet-B2B/constellation-skills.git`
   and take the highest `constellation@<version>` tag, ignoring any tag with
   a suffix after the version, such as `-rc.1`. Tell me the version.
3. From the root of this repository, run:
   claude plugin marketplace add "https://github.com/Planet-B2B/constellation-skills.git#constellation@<version>" --scope project
   claude plugin install constellation@constellation-skills --scope project
   Both commands write the repository's `.claude/settings.json`; do not
   commit it. If step 1 found the marketplace already declared in this
   repository's `.claude/settings.json` at the tag step 2 found, still run
   the first command: it changes nothing when this machine already has that
   release, and adds it when it does not. Tell me it was already declared.
   If it was at another tag, tell me both tags and stop: upgrading is my
   decision. If the first command fails with
   `Cannot add marketplace "constellation-skills": its source doesn't match its extraKnownMarketplaces entry in user or managed settings`,
   my user or managed settings already declare the marketplace from another
   source: tell me and stop. Otherwise tell me whether you added the
   marketplace or found it already there. Then run `claude plugin list` and
   check that the plugin shows the version, enabled.
4. Run `claude mcp list` and find the Constellation connector: a server at
   https://mcp.planetb2b.com/api/mcp, listed as
   `plugin:constellation:constellation` or under a name I gave it. Tell me
   whether it is connected or needs authentication. If it is missing,
   disabled or failing, tell me and stop: re-enabling or changing it is my
   decision. A server of mine named `constellation` at another address does
   not replace the plugin's: if there is one, tell me, and ask before
   changing it.
5. Stop and tell me, in this order, what is left for me to do, leaving out
   a step that does not apply:
   - if you installed the pack in step 3, run `/reload-plugins` in this
     session, so it loads the pack;
   - if step 4 found that the connector needs authentication, run `/mcp`,
     choose the Constellation server and pick Authenticate, then approve the
     sign-in in the browser with my Constellation account;
   - then ask you to "get started with Constellation", which runs the pack's
     `start` skill: it checks the connector, settles my organisation, reads
     my team's defaults page and suggests what to try first.

Do not commit, push or open a pull request. Never ask me for a password or a
token. If a command fails, show me its output and stop.
```

The project scope records the release in the repository, so everyone who
opens it in Claude Code is offered the same version. Commit
`.claude/settings.json` yourself when you are ready.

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
