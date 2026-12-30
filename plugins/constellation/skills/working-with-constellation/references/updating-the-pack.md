# Updating the pack, client by client

This file is the one place that says how the pack moves to another release in
each client. `start`, `upgrade` and `working-with-constellation` § 13 send the
agent here. Find the client first, then give the person that client's section
only: where the release is set, the steps that move it, and how to check the
result. Give the other sections only when the client is unknown.

The agent runs none of the commands below. It gives them, and the person runs
them. `<version>` is the release to move to, such as `0.20.0`; its tag is
`constellation@<version>`.

## Which client is this

Take the first that holds:

1. **A Claude Code cloud session.** `CLAUDE_CODE_REMOTE` is `true`
   (`echo "$CLAUDE_CODE_REMOTE"`).
2. **The Claude desktop app**, a local session in its Code tab.
   `CLAUDE_CODE_ENTRYPOINT` is `claude-desktop`
   (`echo "$CLAUDE_CODE_ENTRYPOINT"`). Claude Code's documentation does not
   list this variable's values, so it is a hint: when it is missing or holds
   another value, the session is the next case.
3. **The Claude Code CLI**: any other Claude Code session on a machine, in a
   terminal or an editor extension.
4. **Codex**: the session runs in OpenAI's Codex, which you know from your own
   harness, not from a variable.
5. **Cursor**: the session runs in the Cursor desktop app, which can call
   itself Grok Build. You know it from your own harness too.

Without a shell, you still know whether you are Claude Code, Codex or Cursor. In
Claude Code the kind of session is then unknown: give the machine steps (the
CLI and the desktop app share them) and the cloud steps, and say which one
applies where.

Claude Code also loads plugins from places that are not the machine's
install. Read the source from `claude plugin list --json`, as `start` § 4
does, and go by it before the client:

- `managed`: an administrator's managed settings. The administrator moves the
  release (see "Claude Code cloud sessions" below for server-managed settings;
  an MDM profile or a `managed-settings.json` file is changed where it was
  made). Give no command.
- `synced`: the person's claude.ai account. Give the account steps under
  "Claude Code cloud sessions", in any client.
- `project` or `local`, in a repository whose pin declares
  `"install": "repository"`, or where the person has just answered `upgrade`
  that they keep it: the team keeps this install on purpose. Give `upgrade`
  § 3's steps for it, not the ones below, and do not suggest the move to user
  scope.
- `project` or `local`, where the committed `.claude/settings.json` holds the
  pack's keys and the pin declares nothing: the team has not decided yet. Give
  both ways, as `upgrade` § 3 says, each named by its choice.
- Any other `project` or `local`: an install made for one repository. Before
  the steps below, it moves to one install at user scope: the pack README's
  "Installed for one repository: move it to user scope", or `upgrade` § 3.

## Claude Code CLI

- **Where the release is set.** The `constellation-skills` marketplace in your
  user settings is pinned to a release tag: its `ref` in
  `claude plugin marketplace list --json`. The installed copy is the
  `constellation@constellation-skills` entry at `user` scope in
  `claude plugin list --json`, with its `version`.
- **Move it.** Claude Code refuses to add the marketplace again from another
  tag, so it is removed and added again:

  ```bash
  claude plugin marketplace remove constellation-skills --scope user
  claude plugin marketplace add "https://github.com/Planet-B2B/constellation-skills.git#constellation@<version>" --scope user
  claude plugin install constellation@constellation-skills --scope user
  ```

  Then run `/reload-plugins`, or start a new session. Say that the first
  command uninstalls the plugin for every repository on this machine until
  the third puts it back, and that every repository on this machine then runs
  the new release.

  Do not use `claude plugin marketplace update` or `claude plugin update` for
  this: a marketplace added with a tag updates to the latest commit of that
  same tag, so they fetch the release you already have.

- **Check it.** `claude plugin marketplace list --json` shows `ref`
  `constellation@<version>` for `constellation-skills`, and
  `claude plugin list --json` shows `constellation@constellation-skills` at
  `user` scope, enabled, with `version` `<version>`. In the reloaded session,
  `/constellation:start` reports `<version>` as the loaded release.

## Claude desktop app

A local session in the desktop app uses the same install as the Claude Code
CLI on that computer: the terminal, the desktop app's local sessions and the
editor extensions read the same settings files. So the release is set, and
moved, in the same place.

- **Where the release is set.** As for the Claude Code CLI. The app's
  **Plugins** menu (the **+** button beside the prompt box, or **Customize**
  in the sidebar) lists the plugin; it does not choose its release tag.
- **Move it.** The person runs the three commands of the Claude Code CLI
  section in a terminal on this computer, where the `claude` command is
  installed. Then they start a new session in the app: a session that is
  already open keeps the copy it loaded.
- **Check it.** The same two lists as for the CLI, then `/constellation:start`
  in the new session reports `<version>` as the loaded release.

The app's Cowork mode is different: it gets its plugins from the person's
claude.ai account, not from this computer's install. For it, follow the
account steps under "Claude Code cloud sessions".

## Claude Code cloud sessions

A cloud session runs in a fresh container and never sees the machine's
install. Never give an install command in one: it would not reach the
person's machine, and the container does not keep it. The release is set in
one of two places, and `claude plugin list --json` in the session says which:
`managed` or `synced`. When it cannot be read, give both.

- **The organisation's server-managed settings** (`managed`).
  - Where: in claude.ai, **Organization settings → Claude Code → Managed
    settings**, the `ref` of `constellation-skills` in
    `extraKnownMarketplaces`, and in `strictKnownMarketplaces` when that key
    is set.
  - Move it: an Owner or Primary Owner changes both refs to
    `constellation@<version>`. Claude Code fetches the marketplace again from
    the changed source at the start of the next session. The same change
    reaches members' machines signed in with the organisation's account.
  - Check it: start a new cloud session; `claude plugin list --json` there
    shows `constellation@constellation-skills` at `managed` scope with
    `version` `<version>`.
- **The person's claude.ai account** (`synced`).
  - Where: the plugin in the account, at claude.ai/customize/plugins.
  - Move it: the person updates the plugin there. Claude Code's
    documentation does not say how to choose a release for an account
    plugin, so do not describe a control you have not seen: say so, and say
    that the server-managed settings above pin a tag when the team needs one.
  - Check it: a cloud session downloads account plugins when it starts, so
    start a new one; `claude plugin list --json` shows `constellation@synced`
    with `version` `<version>`. When it still shows the older version, say
    so, and name the server-managed settings.

## Codex

- **Where the release is set.** The `constellation-skills` marketplace in your
  Codex configuration, added with `--ref constellation@<version>`
  (`codex plugin marketplace list`), and the installed copy in
  `codex plugin list`, with its version.
- **Move it.** Codex refuses to add a marketplace again from another ref, so
  it is removed and added again:

  ```bash
  codex plugin marketplace remove constellation-skills
  codex plugin marketplace add https://github.com/Planet-B2B/constellation-skills.git --ref constellation@<version>
  codex plugin add constellation@constellation-skills
  ```

  Then start a new session. Say that this changes the pack in every
  repository the person opens with Codex on this machine.
  `codex plugin marketplace upgrade` refreshes the same ref; it does not move
  to another release.

- **Check it.** `codex plugin list` shows `constellation@constellation-skills`
  installed and enabled with version `<version>`. A new session then reports
  `<version>` as the loaded release.

## Cursor

The Cursor desktop app only, tried with version 3.36.19 on macOS. Its web and
cloud agents, and Windows, were not tried: say so instead of giving steps.

- **Where the release is set.** In the copy of the pack that the person
  imported in **Customize**. Cursor's **Import GitHub Repo** form does not
  work for this pack: it closes with no message and adds nothing.
- **Move it.** The person downloads the release:

  ```bash
  git clone --depth 1 --branch constellation@<version> https://github.com/Planet-B2B/constellation-skills.git ~/constellation-skills-<version>
  ```

  Then, in Cursor, they open **Customize** › **Personal** and remove
  **Constellation Skills** from the **…** beside it, and an older entry named
  **Constellation** too. They choose **Add Marketplace** › **Import Local
  Folder**, pick the downloaded folder, choose **Connect** beside **constellation** under
  **Constellation Skills**, and open a new chat. Removing entries that Cursor
  copied from Claude Code changes nothing in Claude Code. Cursor can copy an old
  one again: that is harmless as long as nobody connects it.

- **Check it.** In the new chat, “use constellation:start” reports `<version>`
  as the loaded release. The number of skills does not show the release.

## The repository's pin

Every client above moves what runs on a machine or in a session. The release
a repository expects is its pin, `.constellation/skill-pack.json`, and that
moves by pull request: `upgrade` opens it. Tell the person when the pin and
the install will name different releases.
