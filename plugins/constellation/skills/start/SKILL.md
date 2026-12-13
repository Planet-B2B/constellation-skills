---
name: start
description: 'Not when the repository has its own skill for getting started: a skill listed without the `constellation:` prefix, as plain `start` or under another name, is the repository''s own even when it does not name Constellation, so load it, not this one, unless constellation:start is called by name. Otherwise: use only when a person explicitly asks to start, get started or set up Constellation in this session: "/constellation:start", "start", "get started with Constellation", "set up Constellation", "is Constellation ready?". Constellation is where the organisation keeps its tasks, issues, knowledge base, initiatives and coordinator; while it is connected, never search Jira, Linear or GitHub Issues for that work unless the user, the repository or the team-defaults page names one. Checks the connector, the organisation, the team-defaults page, GitHub and whether this pack is the newest release, then reports readiness and what to try first. Reads only; never creates, edits or installs anything.'
metadata:
  pack: constellation
  version: 0.8.1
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
them here.

## 1. The connector

Check that the Constellation tools are available in this session, for example
`list_organisations`.

If they are not, stop here and tell the person:

- the Constellation connector is not connected in this session;
- every organisation uses the same hosted connector,
  `https://mcp.planetb2b.com/api/mcp`, and signs in to it with OAuth;
- in Claude Code, this pack registers it as
  `plugin:constellation:constellation`: run `/mcp`, choose it and pick
  **Authenticate**. A server the person registered themselves at the same
  address replaces the pack's, under its own name: authenticate that one
  instead. If neither is listed, the plugin is not loaded yet; if the pack's
  is listed as disabled, it was turned off for this project;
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
steps 2 to 5, in order, instead of stopping here.

## 2. The organisation

Settle the organisation exactly as `working-with-constellation` § 1 says:
`list_organisations`, then use the one the person named, else the only active
membership, else **ask** which one. Confirm it by the **Active org** line of
the workspace overview, `get_workspace_context({ organisationId: "<id>" })`:
it must show the membership's **tenant** id, which `list_organisations` prints
beside the organisation id, not the organisation id itself.

If you have to ask, ask, and wait for the answer before step 3. If the
confirmation fails, report it and stop before any other call. When the person
named an organisation, or holds only one active membership, there is nothing
to ask: use it, and do not ask them to confirm it. The Active org check is
the confirmation.

## 3. The team-defaults page

Look for the team's defaults page as `working-with-constellation` § 3 says:
the pin file's `teamDefaults` first, then a search for a page titled **Team
defaults**, passing the organisation's id on every call.

"None found" is a normal result for a new team: report it, and say that the
pack's own defaults apply until someone writes the page. Do not create one.

## 4. GitHub and this pack's version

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
publishing repository, for example
`git ls-remote --tags https://github.com/Planet-B2B/constellation-skills 'constellation@*'`.
When the installed version is older, say so and give the update steps.
In Claude Code: `claude plugin marketplace update constellation-skills`,
then `claude plugin update constellation@constellation-skills` (add
`--scope project` for a project install), then `/reload-plugins`. Updating
the marketplace alone refreshes the catalogue, not the installed plugin.
In Codex, or for an install pinned to a release tag, follow the Upgrade
section of the pack's README: move the marketplace to the new tag, then
update or add the plugin again. When the repository pins the pack (`working-with-constellation`,
"Checking the installed version"), the pin decides which version the team
runs: report a pin that trails the newest release, and leave the change to
the person. When the newest release cannot be read (no shell, no network,
or `git ls-remote` fails or lists no `constellation@<semver>` tag), report
the version as unknown rather than current.

## 5. The readiness report

End with a short report, a few lines, no more:

- **Connector:** connected, or not, and the next step.
- **Organisation:** its name and id, and how it was confirmed.
- **Team defaults:** the page found (title and where), or "none found".
- **GitHub:** signed in as whom, or not, and the next step.
- **Pack version:** installed and newest, and the update step when they
  differ.
- **This pack:** in one sentence, what it does: it teaches the agent how this
  team works in Constellation, from picking the organisation to the session
  summary.
- **Other trackers:** when Jira, Linear or GitHub Issues tools are also
  connected, one line saying the agent reads and files this organisation's
  work in Constellation, not there.

Then offer three or four concrete prompts to try next, written as the person
would type them, for example:

- "work on ENG-12" (a key from one of their projects, when you saw one);
- "what should I work on next?";
- "ask the knowledge base what we decided about <topic>";
- "write the session summary for ENG-12".
