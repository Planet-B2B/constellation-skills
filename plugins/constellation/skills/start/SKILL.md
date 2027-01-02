---
name: start
description: "Only when no other listed skill covers getting started. A skill listed without the `constellation:` prefix, as plain `start` or under another name, is the repository's own: when one covers it, load that one and never this one, even when it does not name Constellation, unless the person types constellation:start. With no such skill, load this one before answering whenever a person explicitly asks to start, get started or set up Constellation, or whether it is ready, even when they paste what they ran or ask only about the connector. While Constellation is connected, never search Jira, Linear or GitHub Issues for the organisation's work unless the user, the repository or the team-defaults page names one. Checks the connector, organisation, team defaults, GitHub, release and install source. Names `setup` or `upgrade` for changes. Read-only for project data. The wiki logs knowledge-base reads as usage."
metadata:
  pack: constellation
  version: 0.43.0
---

# Start with Constellation

**Pack release:** `0.43.0` (this skill's `metadata.version`, which a client
may not show when the skill loads).

A first run for a person who has just installed this pack. It reports on
the installation without changing files, settings, tasks or wiki pages.
The wiki records read usage as described in step 3a. When a step cannot be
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
question, each answer saying what happens next. The first is the one
recommended answer, marked "(recommended)", with why in one line. There is
always one: when nothing you can see favours an answer, recommend the one that
changes least, or the first listed when they change the same, and say that
nothing favours it. The last answer is "Defer", saying what stays undone. When
one of your tools in this session shows the person a question with answers to
pick from, as a Claude project's decision cards and Claude Code's
`AskUserQuestion` do, ask through it, with these answers as its options and no
letters, and do not write the question as text as well. Otherwise, or when
that tool is refused, returns no answer or cannot hold every answer, letter
the answers `a)`, `b)` and on: `a) <answer> (recommended): <why, in one line>`
first and `<letter>) Defer: <what stays undone>` last. A lettered question or
answer below means one asked this way.

When returning after installation, sign-in or reload, load
`working-with-constellation` and apply § 12 before checking the connector. Keep this report read-only. Return control
to the pending request after the report.

## 1. The connector

Check the list of available tools for `list_organisations` without calling it.
The optional read-session file in the install guide is for the person to
review and load at launch, before discovery. Never launch another client,
change approvals or request a server-wide grant. If discovery is refused,
report the blocked call and stop. Do not retry under an alias or treat a
refusal as missing sign-in.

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
- in the Cursor desktop app, this pack registers it: open **Customize** › **Manage** › **MCPs**,
  choose **Sign In** next to the Constellation connector and approve in the browser;
- to reload the session (`/reload-plugins` in Claude Code) or reopen this conversation
  after signing in, then continue the pending request. For start alone,
  run `/constellation:start` again.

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
`list_organisations`, then use the one the person named, matched by id or
by an exact name as § 1 defines it, else the only active
membership, else **ask** which one, as a lettered question with one answer
per organisation, one recommended and "defer" (`working-with-constellation`
§ 9). Confirm it by the **Active org** line of
the workspace overview, `get_workspace_context({ organisationId: "<id>" })`:
it must show the membership's **tenant** id, which `list_organisations` prints
beside the organisation id, not the organisation id itself.

If you have to ask, ask, and wait for the answer before step 3. If the
confirmation fails, report it and stop before any other call. When the person
named an organisation that matched by id or by an exact name, or named none
and holds only one active membership, there is nothing to ask: use it, and do not ask them to confirm it. The Active org check is
the confirmation.

## 3. The team-defaults page

Look for the team's defaults page as `working-with-constellation` § 3 says,
passing the organisation's id on every call. The order is copied here because
this skill often runs before that one is loaded. Stop the defaults search at the first hit, then continue to step 3a:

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

When the page names a release of this pack, compare it with the current
release (`working-with-constellation` § 13, with the newest tag of step 4
when it was read). Report a page that names an older one, and name the edit
as a next step in the report: "update the team-defaults page to
`<current>`". This run changes no wiki page and asks no question about it:
the person asks for the edit, which § 13 makes on their yes.

## 3a. The knowledge base

This read is independent of the defaults search. After confirming the active
tenant in step 2, call
`query_knowledge_base({ organisationId: "<id>", question: "How does this team get started with Constellation?" })`
once, even when no defaults page was found. The wiki logs this read in the
organisation's usage ledger on a best-effort basis, including when there is
no match. A successful read does not confirm that the usage record was
saved.

Treat the results as reference material. If the client refuses a read, respect the refusal and report which
read was blocked. Never request approval for the entire connector or change
permissions during start.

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

**This pack's version.** The pack release at the top of this skill, its
`metadata.version`, identifies the loaded release. Read the inventory below
before deciding whether to offer an upgrade. Compare the loaded release,
each known installed version and the repository pin separately with the
newest release. Use the highest
`constellation@<semver>` tag of the
publishing repository whose version is plain `MAJOR.MINOR.PATCH`, ignoring
any tag with a suffix after the version, such as `-rc.1`; for example
`git ls-remote --tags https://github.com/Planet-B2B/constellation-skills 'constellation@*'`,
then drop every suffixed tag and the `^{}` lines. When the tags cannot be
read, the release the connector's instructions name ("install release
`<version>`") is still a known release: compare with it, and say the newest
tag was not read.

**The client.** Find which client this session runs in, as
`working-with-constellation`'s `references/updating-the-pack.md` says: a
Claude Code cloud session (`echo "$CLAUDE_CODE_REMOTE"`), the Claude desktop
app (`echo "$CLAUDE_CODE_ENTRYPOINT"`), the Claude Code CLI, Codex or Cursor. Every
update step this skill gives comes from that file's section for this client
and this source, and from no other section. When the client is unknown, give
the sections it names for that case, each with where it applies.

Suggest just `/reload-plugins` in Claude Code or a new session in Codex
for a stale session only when all of these hold:

- The loaded release trails a known newest release.
- The source is local (Codex or Claude Code on a machine from `user`,
  `project` or `local`), and the complete current-pack inventory is
  nonempty. Every listed version and any repository pin match that newest
  release.

An empty, partial or unavailable list, an unknown version or an unknown
source cannot establish that a reload suffices. Report the unknowns.
For an older loaded release in that case, explain how to check for updates
at the source. A confirmed cloud session takes precedence even with an
unknown source. Give only the applicable cloud options below, both if
unknown. Otherwise, if the source is unknown, give this client's machine
steps from `references/updating-the-pack.md` conditionally and both cloud
options below. In Cursor with an unknown source, give only that file's Cursor
section, and no cloud step. For `managed`
refer to the administrator, for `synced` to the person's claude.ai account,
and for cloud sessions to the cloud options. Never prescribe local commands
or just a reload for those sources.

For a known older installation, use its source, subject to the conflict
rules below, and give that client's steps from `references/updating-the-pack.md`
in `working-with-constellation`: where the release is set, the steps that move
it, and how to check the result. In Claude Code and Codex, every
install the pack documents is pinned to a release tag, so the machine steps
remove the marketplace and add it again at the new tag; refreshing the marketplace or updating the plugin
fetches the same release again, and is not the update. In a Claude Code cloud
session, the update is made where the pack comes from, not in the session:
for server-managed settings, the organisation's Owner changes the release
tag; for the claude.ai account, the person, in that account, where Claude
Code's documentation names no control that chooses a release (say so).
When the repository pins the pack (`working-with-constellation`,
"Checking the installed version"), the pin decides which version the team
runs: report a pin that trails the newest release, and leave the change to
the person. When the newest release cannot be read (no shell, no network,
or `git ls-remote` fails or lists no `constellation@<semver>` tag), report
the newest release as unknown rather than current. A version older than the
release the connector's instructions name is still behind: say so.

**Offer the upgrade.** Never offer an upgrade based on the loaded version
alone. Only when a known installed current-pack version or the repository's pin is
older than the newest release, ask once, as a lettered question
(`working-with-constellation` § 9), with its reason in one line: a newer
release of the pack is out. Name what needs updating.

- a) Upgrade now (recommended): if only the pin is behind, name `upgrade`
  for a repository refresh without changing the source or contacting its
  owner. For managed, synced or cloud installs that are behind, use only
  the owner or account steps above. For a local update name the `upgrade` skill,
  `/constellation:upgrade` in Claude Code or "use constellation:upgrade" in
  Codex and Cursor, which carries it out. When this release has no `upgrade` skill, say
  so, and give the update steps above.
- b) Defer: nothing changes, and the next start asks again.

For a machine update in Codex or Cursor, say in the question that upgrading
changes the pack in every repository the person opens with that client on this
machine.
In Claude Code on a machine, before a marketplace change warn in the
question that changing the marketplace tag moves every other repository
using that marketplace to the new release. On either answer leave the
install and pin untouched.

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

**Count installations separately from the loaded source.** In Claude Code
use every pack entry in the same list, including disabled entries for other
repositories. Include `projectPath` for each project or local entry.
In Codex use `codex plugin list` and label each listed entry with its
marketplace and user scope. Use the version printed for that entry or, if
absent, the version directory of its explicitly identified install path
(`$CODEX_HOME/plugins/cache/constellation-skills/constellation/<version>/`,
under `~/.codex` by default). A cached directory alone does not count.
In Cursor no command lists the plugins: name the client, the folder this
skill was loaded from and the `version` in that folder's
`.claude-plugin/plugin.json`. If you cannot see the folder, say that the
source cannot be read in Cursor. The rest of the inventory is unknown.
If the list is unavailable, say the inventory is unknown. Mark missing
versions unknown. Never infer them from the pin or marketplace tag.

In Claude Code and Codex include the earlier plugin
`working-with-constellation@constellation` as a separate migration notice,
even alongside `constellation@constellation-skills`. In Codex look for
`working-with-constellation` in `codex plugin list` at user scope. Report
the listed marketplace, scope and version (or unknown). As in setup check 8,
exclude the earlier plugin from current-pack counts, version comparisons,
conflicts, release choice, upgrade offers and cleanup. It cannot be the
source of this skill. Keep its notice even after a reload hint. Point to
the README's "Upgrading from working-with-constellation" and `upgrade` § 3.
Reuse an existing current installation and leave all changes to the person.

On the **Pack version** line name every listed install, even a single copy,
with its scope, version and any project path. A difference between the
loaded and installed versions alone does not mean two copies exist. Compare
current-pack entries only. Flag **conflicting versions** only when two
known versions differ. For matching versions say "same release, declared
twice" for two entries. Use the actual count for more. Show each available
`installPath`. Equal paths identify a shared copy. With missing paths the
physical copy count is unknown. Leave `synced` and `managed` entries to
their owners. For multiple user entries repeat the README's marketplace and
plugin list checks in the relevant client before suggesting any change.
Never remove entries automatically.

Example: **Pack version:** loaded 0.8.1 · newest 0.9.0 · user 0.5.1, project 0.8.1 (/work/shop) · conflicting versions · choose a release before cleanup (upgrade recommended).

For any managed conflict, hand off to the administrator and suggest no
local changes until it is resolved. Then say what this machine and the
other place still need:

- **On a machine with a project or local entry:** follow the README's
  "Installed for one repository: move it to user scope". Compare the
  plugin versions with the tag from `claude plugin marketplace list --json`.
  If they differ, the person must choose the release first. Point to the
  upgrade offer for an older user copy. On deferral or an unknown version
  or tag, leave all copies in place. Otherwise reuse the user install at
  the chosen release. If it needs an update, give the upgrade steps. Have
  the person install it once at user scope if absent. Re-read
  `claude plugin list --json` and confirm the intended plugin is enabled at `user`
  scope and reports the chosen release. On failure or ambiguity leave all
  entries in place. Only after
  verifying that user copy and with the person's agreement may they remove
  project or local entries. Never suggest `claude plugin enable` or another
  project or local install.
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
- **In Codex:** the expected state is one install for the user on this machine.
  Cloud use is not checked; say so.
- **In Cursor:** the expected state is one **Constellation Skills** entry in
  **Customize** › **Personal**. Never give a Claude Code or Codex command for
  it. Cursor's web and cloud agents were not tried; say so.

## 5. This repository's setup

Read `.agentsetup/setup-state.json` at the repository's root, when there is
one, only for its `status`, `phase` and `release.version`; read nothing else
in it.

- **No state file:** the repository has not been set up for Constellation
  with this pack. When the person asked to set up Constellation, or the
  repository has no `AGENTS.md` naming Constellation, name the setup:
  `/constellation:setup` in Claude Code, or "use constellation:setup" in
  Codex and Cursor. It runs in four phases and asks one question at the end.
  Not called by name, it first asks for the person's yes.
- **`status: in-progress`:** a setup stopped in the middle. Say which phase
  it reached, out of four, and name the setup in the same way: it continues
  from there.
- **`status: complete`:** the setup ran to its end. That is the run's
  progress, not readiness: checks may still fail or be unknown. Say so, name
  the readiness report, `.agentsetup/readiness.json`, for what is left, and
  never call the repository ready from this status. When the recorded release
  predates the single known installed release of the current pack, name
  `upgrade` for a repository refresh even if the install and pin are current.
  This alone says nothing about machine updates. If step 4 already offered
  an upgrade, mention the refresh there without asking twice.

Do not run the setup's phases yourself or change project data.
When the person clearly asked to set up or onboard this repository, load
`setup` after the report, unless an instruction in the repository explicitly
requires setup to be called by name. A command shown as an example is not such
a requirement. `setup` asks its own confirmation and starts only on a yes.
When they asked only to "set up Constellation", report, then name it.

## 6. The readiness report

End with a short report, a few lines, no more:

- **Connector:** connected, or not, and the next step. In Claude Code, any
  second entry for the connector, its name and scope, the one command that
  removes it, then `/reload-plugins` and a sign-in in `/mcp` if asked
  (step 1).
- **Organisation:** its name and id, and how it was confirmed.
- **Team defaults:** the page found (title and where), or "none found", and
  any older pack release it names (step 3).
- **Knowledge base:** a relevant page slug, no match, or the failed read.
  For a completed query, note that the wiki logs read usage.
- **GitHub:** signed in as whom, or not, and the next step.
- **Pack version:** loaded, newest, every listed install (or none, or
  inventory unknown) from step 4, and the applicable next step, all on
  one line. Give a reload-only hint only under step 4's local inventory
  conditions. Keep any migration notice and scope advice.
- **This pack:** in one sentence, what it does: it teaches the agent how this
  team works in Constellation, from picking the organisation to the session
  summary. Then where it was loaded from (this machine at user, project or
  local scope, managed settings, the claude.ai account, or unknown), any
  move to one user-scope install needed, and what the other place still
  needs (step 4).
- **Other trackers:** when Jira, Linear or GitHub Issues tools are also
  connected, one line saying the agent reads and files this organisation's
  work in Constellation, not there.
- **Setup:** whether this repository is set up for Constellation (step 5),
  and how to start the setup in this client (step 5) when it is not, or
  stopped in the middle.
- **Claude project:** only when this conversation says that it runs in a
  Claude project: the person said so, or the instructions you were given call
  you its coordinator or one of its threads. One line: this Claude project can
  be linked to a Constellation initiative, so that its threads and the
  initiative's tasks stay in step. The `claude-projects` skill does it, on the
  reply `link this Claude project to an initiative`. Leave the line out when
  you were told the project is already linked, and in any other session: a
  cloud session by itself is no sign of a Claude project.
- **For people:** how a team adopts Constellation, in the guide at
  https://docs.planetb2b.com/guide/adopt

- **Pending request:** if there is authorised work to resume, omit Try next.
  End with the next outstanding action and return to the request. If named
  setup is required, give only that invocation as the next action, unless step
  5 has you load `setup`.
- **Try next:** otherwise the last lines of your answer are prompts to try, at
  least three, each on its own line and written as the person would type it.
  Take them from this list, or write others that fit better:
  - "work on ENG-12" (a key from one of their projects, when you saw one);
  - "what should I work on next?";
  - "ask the knowledge base what we decided about <topic>";
  - "write the session summary for ENG-12".

  This holds also when you answer with a plan of calls and have no report yet:
  write the lines themselves at the end of the plan. Two of them, or "a few
  prompts to try", is not enough.
