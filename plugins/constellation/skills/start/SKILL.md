---
name: start
description: 'Not when the repository has its own skill for getting started: a skill listed without the `constellation:` prefix, as plain `start` or under another name, is the repository''s own even when it does not name Constellation, so load it, not this one, unless constellation:start is called by name. Otherwise: use only when a person explicitly asks to start, get started or set up Constellation, and load it before answering, even when they paste what they ran or ask only about the connector: "/constellation:start", "start", "get started with Constellation", "set up Constellation", "is Constellation ready?". While Constellation is connected, never search Jira, Linear or GitHub Issues for the organisation''s work unless the user, the repository or the team-defaults page names one. Checks the connector, the organisation, the team-defaults page, GitHub, this pack''s release and install source, then reports, naming `setup` or `upgrade` for any change. Reads only; never creates, edits or installs anything.'
metadata:
  pack: constellation
  version: 0.17.0
---

# Start with Constellation

A first run for a person who has just installed this pack. It reads and
reports; it never creates, edits or installs anything. When a step cannot be
done, say so in the report and carry on with the next step that still makes
sense: this skill degrades, it does not fail.

If the repository has its own skill for getting started, listed without the
`constellation:` prefix (a plain `start`, or another name), use that skill
instead of this one, and do not follow the steps below
(`working-with-constellation` § 7). The one exception: the person called this
skill by its namespaced name, `/constellation:start` or "use
constellation:start". Then they asked for this pack's first run; carry on.

The rules for each step live in the `working-with-constellation` skill of this
pack. Load it and follow its sections as named below; do not restate or change
them here. The rule for questions is copied below, because this skill often
asks its first question before that one is loaded.

**Questions.** Every question this skill has you ask the person follows
`working-with-constellation` § 9, whether or not you loaded it. Ask one
question, and letter its answers `a)`, `b)` and on, each saying what happens
next. `a)` is the one recommended answer, written
`a) <answer> (recommended): <why, in one line>`. There is always one: when
nothing you can see favours an answer, recommend the one that changes least,
or the first listed when they change the same, and say that nothing favours
it. The last answer is `<letter>) Defer: <what stays undone>`.

## 1. The connector

Check that the Constellation tools are available in this session, for example
`list_organisations`.

If they are not, stop here and tell the person:

- the Constellation connector is not connected in this session;
- every organisation uses the same hosted connector,
  `https://mcp.planetb2b.com/api/mcp`, and signs in to it with OAuth;
- in Claude Code, this pack registers it as
  `plugin:constellation:constellation`: run `/mcp`, choose it and pick
  **Authenticate**. A server the person added themselves at the same address
  hides the pack's: do not sign in to it, follow "A second entry for the
  connector" below. If neither is listed, the plugin is not loaded yet; if
  the pack's is listed as disabled, it was turned off for this project;
- in Codex, run `codex mcp add constellation --url https://mcp.planetb2b.com/api/mcp`,
  then `codex mcp login constellation`;
- to reload the session (`/reload-plugins` in Claude Code) or start a new one
  after signing in, then run `/constellation:start` again.

Never invent an address: name the shared one, or the one the team-defaults
page names. Agents reach Constellation through this MCP connector only: do not
try another way in, no `pt` CLI, no REST call, no `curl`, no database. And do
not turn to another tracker: if Jira, Linear or GitHub Issues tools are connected
in this session, they are not where this organisation's work lives
(`working-with-constellation`, "Constellation is the tracker").

When the person asks only for the calls you would make, without making them,
say that the connector is not connected and then write those calls out for
steps 2 to 6, in order, instead of stopping here.

**A second entry for the connector.** In Claude Code only, whether the tools
are available or not. This pack registers the connector itself, as
`plugin:constellation:constellation`. A server the person added at the same
address, `https://mcp.planetb2b.com/api/mcp`, under any name, takes its
place wherever that server loads: in every repository on this machine for one
at user scope, in one repository for one at project or local scope. Claude
Code connects once, with that server, and no longer lists the pack's there.
The tools are then named after that server (`mcp__constellation__<tool>` for
one named `constellation`) instead of
`mcp__plugin_constellation_constellation__<tool>`, so permissions granted
under one set of names do not match the other, and its sign-in is its own.

- **Find it.** With a shell, run `claude mcp list` and look for a server at
  that address whose name is not `plugin:constellation:constellation`; a
  different letter case in the host or a trailing slash is still the same
  address. Leave out one listed as disabled: it does not hide the pack's.
  Then `claude mcp get <name>` gives its scope. Without a shell, look at the
  names of the Constellation tools in this session: when they do not start
  with `mcp__plugin_constellation_constellation__`, they come from another
  entry, whose address is unknown from here: it may be a duplicate, or a
  connector at another address that the person set up on purpose. Say
  that, and ask the person to run `claude mcp list` and
  `claude mcp get <name>` and share the output. Do not call it a duplicate,
  and give no removal command, until that output shows the pack's address.
- **Report it.** Only for an entry `claude mcp list` shows at the pack's
  address: say that it duplicates the pack's own, and give the
  one command that removes it, with its name and scope:
  `claude mcp remove <name> --scope user`, or `--scope local`, run in this
  repository. A server at project scope comes from the repository's
  `.mcp.json`, which the team shares: give
  `claude mcp remove <name> --scope project`, and say that it changes a
  file of the repository, so it is the team's decision. For a server from
  any other source, name the source and say that it is removed there; give
  no command.
- **After the removal.** The person runs `/reload-plugins` or starts a new
  session: `plugin:constellation:constellation` is listed again, and the
  tools take the pack's names. If `/mcp` then shows it as needing
  authentication, they sign in there.

Never run the removal yourself: this skill reads only. Never tell the person
to add the connector by hand with `claude mcp add`: the pack registers it. A
server at another address, such as a self-hosted or staging connector, is
not a duplicate: it is the README's "To use another address".

## 2. The organisation

Settle the organisation exactly as `working-with-constellation` § 1 says:
`list_organisations`, then use the one the person named, else the only active
membership, else **ask** which one, as a lettered question with one answer
per organisation, one recommended and "defer" (`working-with-constellation`
§ 9). Confirm it by the **Active org** line of
the workspace overview, `get_workspace_context({ organisationId: "<id>" })`:
it must show the membership's **tenant** id, which `list_organisations` prints
beside the organisation id, not the organisation id itself.

If you have to ask, ask, and wait for the answer before step 3. If the
confirmation fails, report it and stop before any other call. When the person
named an organisation, or holds only one active membership, there is nothing
to ask: use it, and do not ask them to confirm it. The Active org check is
the confirmation.

## 3. The team-defaults page

Look for the team's defaults page as `working-with-constellation` § 3 says,
passing the organisation's id on every call. The order is copied here because
this skill often runs before that one is loaded. Stop at the first hit:

1. Read the repository's pin file, `.constellation/skill-pack.json`. When its
   `teamDefaults` field names a page, open that page:
   `get_page({ page: "<page>", spaceSlug: "<spaceSlug>", organisationId: "<id>" })`.
   If it does not open, report that, and do not search instead.
2. Only when the pin file is missing or names no page, search for a page
   titled **Team defaults**: `search_pages` with the query `team defaults`.
   Read every page of results and leave out pages marked archived. Open a
   single hit by the id the search returned. When several pages have that
   title, ask which one, with one lettered answer per page.

"None found" is a normal result for a new team: report it, and say that the
pack's own defaults apply until someone writes the page. Do not create one.

## 4. GitHub, this pack's version and where it was loaded from

**GitHub.** When the session has a shell with the `gh` CLI, run
`gh auth status`. Otherwise, when GitHub connector tools are listed, make
one read-only call that returns the signed-in account (a tool such as
`get_me`, or the authenticated-user endpoint). Report signed in, and as
whom, only from what that command or call returned. A listed tool is not
proof: when no such call is available, or it fails, report GitHub
authentication as unknown, not signed in. Give the next step
(`gh auth login`, or connecting the GitHub connector). Do not sign in for
the person.

**This pack's version.** Compare this skill's own `metadata.version` with
the newest release: the highest `constellation@<semver>` tag of the
publishing repository whose version is plain `MAJOR.MINOR.PATCH`, ignoring
any tag with a suffix after the version, such as `-rc.1`; for example
`git ls-remote --tags https://github.com/Planet-B2B/constellation-skills 'constellation@*'`,
then drop every suffixed tag and the `^{}` lines.
When the installed version is older, say so and give the update steps.
In Claude Code on a machine: `claude plugin marketplace update constellation-skills`,
then `claude plugin update constellation@constellation-skills --scope user`,
then `/reload-plugins`. Updating
the marketplace alone refreshes the catalogue, not the installed plugin.
In Codex, or for an install pinned to a release tag, follow the Upgrade
section of the pack's README: move the marketplace to the new tag, then
update or add the plugin again. In a Claude Code cloud session, the update
is made where the pack comes from, not in the session: for server-managed
settings, the organisation's Owner changes the release tag (the README's
"Org-wide install"); for the claude.ai account, the person, in that account.
When the repository pins the pack (`working-with-constellation`,
"Checking the installed version"), the pin decides which version the team
runs: report a pin that trails the newest release, and leave the change to
the person. When the newest release cannot be read (no shell, no network,
or `git ls-remote` fails or lists no `constellation@<semver>` tag), report
the version as unknown rather than current.

**Offer the upgrade.** When the installed release or the repository's pin is
older than the newest release, ask once, as a lettered question
(`working-with-constellation` § 9), with its reason in one line: a newer
release of the pack is out, and upgrading changes what runs on this machine.

- a) Upgrade now (recommended): name the `upgrade` skill,
  `/constellation:upgrade` in Claude Code or "use constellation:upgrade" in
  Codex, which carries it out. When this release has no `upgrade` skill, say
  so, and give the update steps above.
- b) Defer: nothing changes, and the next start asks again.

In Codex, say in the question that upgrading changes the pack in every
repository the person opens with Codex on this machine. This skill runs no
update itself, on either answer.

**Where this pack was loaded from.** In Claude Code a session loads the pack
from where it runs, and each place covers only its own sessions: this
machine, or, for cloud sessions, the organisation's server-managed settings
or the person's claude.ai account (the README's "Two places: this machine and
cloud sessions"). Tell them apart this way:

- **The kind of session.** `CLAUDE_CODE_REMOTE` is `true` in a cloud session
  and never `true` on a machine: read it with `echo "$CLAUDE_CODE_REMOTE"`.
  Without a shell, the kind is unknown.
- **The source.** With a shell, run `claude plugin list --json` from the
  repository's root and read the `scope` of each enabled entry for this pack:
  an id `constellation@<marketplace>`, or `constellation@synced`. A `project`
  or `local` entry counts only when its `projectPath` is this repository.
  `user`, `project` or `local` is this machine, at that scope. `managed` is
  managed settings. `synced` is the person's claude.ai account. Report the
  scope as the list gives it. When no entry applies, or the command fails or
  cannot run, report the source as unknown: do not infer it from the kind of
  session. Without a shell, both are unknown: name both places, the README's
  install section for a machine and the two claude.ai steps for cloud
  sessions.
- **Other entries.** Also name, with its scope, version and `projectPath`,
  each entry for this pack at `project` or `local` scope: one made for
  another repository, or one beside a `user` entry. Another repository lists
  such an install as disabled, because it was made for one repository only.

Then say what this machine and the other place still need:

- **On a machine, from `project` or `local`, or with other entries:** the
  pack is installed once per machine, at user scope, and every repository
  gets it. Name the README's "Installed for one repository: move it to user
  scope": one user-scope install at the release this machine already has,
  then the project or local install removed, in that order. Never suggest
  `claude plugin enable`, or another install at project or local scope.
- **On a machine, from `user`, `project` or `local`:** cloud sessions do not
  see this install. For an organisation, the Owner adds the pack to the
  server-managed settings in claude.ai; this also covers members' machines
  signed in with the organisation's account. Otherwise, the person adds the
  plugin to their claude.ai account at claude.ai/customize/plugins.
- **On a machine, from `managed`:** cloud sessions have it only when these
  are server-managed settings, set in claude.ai; an MDM profile or a
  `managed-settings.json` file stays on the machine. The list does not say
  which, so say so.
- **On a machine, from `synced`:** the claude.ai account also brings the
  pack into the person's cloud sessions.
- **In a cloud session:** the person's machine cannot be seen from here: say
  so, and say that the README covers the machine install. Never tell the
  person to run `/plugin install`, `claude plugin install` or any other
  install command in a cloud session: it would not reach their machine, and
  the container does not keep it. When the source is unknown, name the two
  steps for cloud sessions: the Owner's server-managed settings, and the
  person's claude.ai account.
- **In Codex:** the pack is installed on this machine, once for the user.
  Cloud use is not checked; say so.

## 5. This repository's setup

Read `.agentsetup/setup-state.json` at the repository's root, when there is
one, only for its `status`, `phase` and `release.version`; read nothing else
in it.

- **No state file:** the repository has not been set up for Constellation
  with this pack. When the person asked to set up Constellation, or the
  repository has no `AGENTS.md` naming Constellation, name the setup:
  `/constellation:setup` in Claude Code, or "use constellation:setup" in
  Codex. It runs in four phases and asks one question at the end.
- **`status: in-progress`:** a setup stopped in the middle. Say which phase
  it reached, out of four, and name `/constellation:setup`, which continues
  from there.
- **`status: complete`:** the setup ran to its end. That is the run's
  progress, not readiness: checks may still fail or be unknown. Say so, name
  the readiness report, `.agentsetup/readiness.json`, for what is left, and
  never call the repository ready from this status. When its release is
  older than this one, the upgrade offer in step 4 covers it.

Do not run the setup yourself, and change nothing: this skill only reads.
When the person asked to "set up Constellation", the setup is the answer:
report, then name it.

## 6. The readiness report

End with a short report, a few lines, no more:

- **Connector:** connected, or not, and the next step. In Claude Code, any
  second entry for the connector, its name and scope, the one command that
  removes it, then `/reload-plugins` and a sign-in in `/mcp` if asked
  (step 1).
- **Organisation:** its name and id, and how it was confirmed.
- **Team defaults:** the page found (title and where), or "none found".
- **GitHub:** signed in as whom, or not, and the next step.
- **Pack version:** installed and newest, and the update step when they
  differ.
- **This pack:** in one sentence, what it does: it teaches the agent how this
  team works in Constellation, from picking the organisation to the session
  summary. Then where it was loaded from (this machine at user, project or
  local scope, managed settings, the claude.ai account, or unknown), any
  other entry for it with the move to one user-scope install, and what the
  other place still needs (step 4).
- **Other trackers:** when Jira, Linear or GitHub Issues tools are also
  connected, one line saying the agent reads and files this organisation's
  work in Constellation, not there.
- **Setup:** whether this repository is set up for Constellation (step 5),
  and `/constellation:setup` when it is not, or stopped in the middle.
- **For people:** how a team adopts Constellation, in the guide at
  https://docs.planetb2b.com/guide/adopt

- **Try next:** three or four concrete prompts, written as the person would
  type them. Never fewer than three, however long the report above is. Write
  each one out in full, also when you answer with a plan of what you would do
  instead of running it: "three or four prompts" alone is not the prompts.

The report always ends with those prompts, for example:

- "work on ENG-12" (a key from one of their projects, when you saw one);
- "what should I work on next?";
- "ask the knowledge base what we decided about <topic>";
- "write the session summary for ENG-12".
