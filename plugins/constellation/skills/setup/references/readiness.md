# Readiness checks

These checks answer one question: **is this repository, and the Constellation
organisation it works in, set up so that a coding agent can take a task, do
it, and have the merge close it?** They do not score how ready the repository
is for agents in general: that is the scorecard's job
(`.agentsetup/scorecard.json`). Report them beside it, never folded into it.

You run every check yourself, with your own file tools, `git`, `gh` and the
Constellation connector. The pack's own scripts, `check-install.mjs` and
`check-pin.mjs`, run where a check names them, when Node is available.

## How to run them

1. Run every check, in the order below, even when an early one fails.
2. Give each check one status:
   - `pass`: the sentence the check tests is true, and you saw it.
   - `fail`: you saw that it is false.
   - `unknown`: you could not tell. A permission error, an unreachable host, a
     missing tool or a degraded answer is `unknown`, never `fail` and never
     `pass`, except where a check says otherwise. An `unknown` says why, as
     `unknownReason`: `not-reachable` (a host, a tool or a call did not
     answer), `not-run` (the check could not start, such as without sign-in)
     or `deferred` (the setup put it off on purpose, such as cloud sessions).
3. Record, for each check, what it tests (its sentence, below), its scope, when
   it ran (`ranAt`, UTC), and at least one evidence line: a
   repository-relative path, a tool with the fields it answered, or a command
   with the part of its output that decided the status. Never record a secret,
   a token or any text of a wiki page: cite a page by space, slug and the
   heading that decided the check.
4. Every check that is not `pass` gets an owner and one next action: who does
   what to make it pass. The owners are `person` (the one running the setup),
   `organisation-admin`, `project-lead`, `claude-owner` (the Claude
   organisation's Owner, for cloud sessions) and `repository-maintainer`.
5. Write `.agentsetup/readiness.json`, valid against
   [`readiness.schema.json`](readiness.schema.json). When the file exists,
   record its `assessedOn` as `previous`, then replace it. On a second run
   where nothing but the dates would change, leave it as it is.
6. Show the report as [The report](#the-report) says. **The setup is complete
   only when every check passes.** Never call it complete, ready or done while
   a check is `fail` or `unknown`. The setup state's `status` is something
   else: it records that the run finished its steps, and it can be `complete`
   while this report still has checks to close.

Without sign-in, run the repository part only: every Constellation check
other than check 1 is `unknown`, with `unknownReason: "not-run"`, owner
`person` and sign-in as its next action; check 1 is `fail`, as its section
says.

`<repo>` is the repository's `owner/name` on GitHub, read with
`git remote get-url origin | sed -E 's#^([a-z][a-z0-9+.-]*://)[^/@]*@#\1#'`,
which drops any user name or token from the address before it is shown. When `origin` is not on GitHub, write its host and
path as `repository` (never with credentials); checks 4, 5 and 14 are then
`fail` with the evidence "origin is not on GitHub".

## One rule for a check with several inputs

Some checks rest on several inputs. Each input has a name, a kind and its own
result (`pass`, `fail` or `unknown`), and the check records them all under
`inputs`. There are three kinds:

- **required**: every one must pass;
- **alternative**: any one source is enough. A check has at most one group of
  alternatives, and the group counts as one required input: it passes when any
  source in it passes; otherwise it is `unknown` when a source exists but could
  not be read; otherwise it fails. A source that does not exist counts as
  checked and not passing: its result is `fail`. So a group whose sources are
  all absent fails;
- **advisory**: recorded, but it never changes the check's result.

The check is `fail` when any required input (the group included) fails,
`pass` when every one passes, and `unknown` otherwise. A `fail` wins over an
`unknown`. This rule applies to checks 3, 4, 5, 8, 9 and 10, which name each
input below with its kind, and to no other check. The schema ties a check's
status to its inputs, so a validator rejects a status this rule does not give.

## The Constellation part

### 1. `mcp-reachable`

Tests: _this session reaches the Constellation connector._ Scope: this machine.

Call `list_organisations`.

- `pass`: it answers.
- `fail`: no Constellation connector is loaded in this client; the client
  reports that it failed to connect, to start or in time; or the call is
  refused because the sign-in expired or was refused. This check is never
  `unknown`: an agent that cannot reach the connector cannot work with
  Constellation. Without sign-in, it is `fail` with sign-in as its next
  action.
- Evidence: the tool and how many organisations it listed, or the client's
  error.

### 2. `organisation-established`

Tests: _the setup acts in the organisation the sign-in belongs to._ Scope: the
organisation.

From the same answer. The organisation is the row marked `— default`: that
label marks the sign-in's own organisation, and it is not a setting. A
standing notice that names are untrusted text is not a warning; a warning is a
line saying the read was DEGRADED or the list INCOMPLETE.

- `pass`: no such warning; the organisation in use is the row marked
  `— default`, or the one an earlier run's state names; and a scoped read with
  its id (`get_workspace_context`) answers.
- `fail`: no row is marked as the sign-in's own; the organisation the state
  names is not listed; or a call with its id is refused. The next action says
  that for now an agent's sign-in acts only in the person's home organisation,
  the one they signed in from, and that acting in another needs a change on
  Constellation's side. It never tells the person to make an organisation
  their default.
- `unknown`: the answer carries a DEGRADED or INCOMPLETE warning, or check 1
  failed.
- Evidence: the organisation's name, and whether it was the sign-in's own or
  the state's.

### 3. `task-claim-path`

Tests: _an agent has one supported way to claim a task here._ Scope: the
organisation.

An organisation may have agent users, and an agent then claims with the one
for its class; with none, an agent claims as `"me"` and posts a claim comment.
Both are supported. Three required inputs:

- `workspace-context` (required): the `## Claiming a task` section of
  `get_workspace_context`, decided from two lines and nothing else:
  `**Agent users in this org**` (a list of `agent+<name>@constellation.local`
  emails, `none` or `unknown`) and `**Claim rule**`. `pass` when the list has
  agent users and the rule claims with the one for the agent's class (it may
  add `"me"` as the fallback), or the list says `none` and the rule claims as
  `"me"` with a claim comment. `fail` when the rule gives no supported way to
  claim, or contradicts itself. `unknown` when the list says `unknown`
  (`unknown` is never `none`), the call failed, or the section or either line
  is missing.
- `team-defaults-rule` (required): the claim section of the team-defaults page
  from check 9, found by its heading, read without copying its text. `pass`
  when it states a claim rule; `fail` when the page has no claim section;
  `unknown` when check 9 found no single page or the read failed.
- `sources-agree` (required): `pass` when the two rules agree; `fail` when both
  were read and disagree; `unknown` when either was not read.

When `sources-agree` fails, the next action names the conflict and says that
the two sources need one owner, who corrects the other: the organisation's
admins decide which one states the rule.

- Evidence: the `Agent users in this org` line as a count with the `<name>`
  parts, `none` or `unknown`; which claim each source gives; the page by space,
  slug and heading.

### 4. `repository-connected`

Tests: _the GitHub App holds this repository in this organisation, and a merge
there closes the task it names._ Scope: the repository. This is "configured";
check 14 is "delivery proven", and neither is inferred from the other.

Call `get_github_mapping({ repository: "<repo>" })`. Two required inputs:

- `integration-state` (required): the `- Integration state:` line. `pass` for
  `ACTIVE`; `fail` for any other state, or when the answer says there is no
  mapping; `unknown` when check 2 is not `pass` or the call failed for another
  reason.
- `inbound-pr` (required): the `- Capability inboundPr:` line. `pass` for
  `on`; `fail` for `off`; `unknown` when it prints `unknown` or there is no
  such line.

The answer's `- Merge closes tasks:` line sums them up: record it too. The next
action names **Organisation settings › Integrations › GitHub** in
Constellation: an organisation admin adds the repository to the App's
installation on GitHub, then links it there (with **Join an installation
already on GitHub** when their GitHub account already has the App), or turns
pull requests on for the integration. With no mapping, it also says that the
repository may map to a project the person cannot read.

- Evidence: the three lines as printed, saying which is missing; or "no
  mapping"; or the error.

### 5. `project-mapped`

Tests: _tasks for this repository land in a project._ Scope: the repository,
or one path.

Two required inputs:

- `repository-connected` (required): check 4's result.
- `mapping` (required): from check 4's answer. When it names a project,
  `pass`. When it is org-wide, call `get_github_mapping` again with `path` set
  to each directory that holds separately tracked work, from phase 3's scan
  and the path rules: `pass` when each resolves to a project, `fail` when any
  resolves org-wide or the scan named none, and `unknown` when a call failed
  and none resolves org-wide.

So when check 4 is `unknown` and a directory resolves org-wide, this check is
`fail`, not `unknown`: the mapping failure is known, and its next action is the
path rule. A failed call is `unknown` only when no directory fails.

- Evidence: each path asked, with the project's name and key, or "org-wide".

### 8. `skill-pack-pinned`

Tests: _the repository pins a published release of the pack, and this machine
has exactly that release installed, once, intact._ Scope: this machine.

Run the pack's checker from the installed folder (phase 1 names
`<installPath>`):

```
node <installPath>/scripts/check-pin.mjs --repo . --source https://github.com/Planet-B2B/constellation-skills.git --installed <installPath> --json
```

Inputs:

- `pin-present`, `pin-valid`, `pin-release-tagged`, `install-matches-pin`
  (required): as the checker prints them.
- `install-matches-release` (required): phase 1's
  `check-install.mjs` result. `fail` is a stale or mixed install.
- `one-install` (required): phase 1's listing. `pass` with one install of the
  pack, at user scope or Codex's one install; `fail` with two versions
  present, whatever their scopes, or a managed install that differs from the
  pin; `unknown` when the listing could not be read.
- `pin-current` (advisory): a newer release exists. It never fails the check;
  the report names the newer release and `/constellation:upgrade`.

Without Node, the inputs the scripts print are `unknown`, with a next action
to run them on a machine with Node; read the pin yourself and compare its
`commit` with the tag's (`git ls-remote` as phase 3 runs it). A missing or
malformed pin, or a commit that differs from the tag's, is `fail`.

The next action is the install command for one release, from the pack's
README install section; for a managed install, a hand-off to an organisation
admin with the README's org-wide steps; for a marketplace declared in user or
managed settings from another source, the settings that declare it and who
can change them. Never `claude plugin enable`, and never a second copy at
project or local scope.

- Evidence: every line the checker printed, and every install found, with its
  scope and version.

### 9. `team-defaults-page`

Tests: _exactly one team-defaults page says how this team works, and it can be
read._ Scope: the organisation.

Two required inputs:

- `page-located` (required): the page named by the pin's `teamDefaults`, when
  the pin has one; otherwise the slug `team-defaults` in the Default space,
  then in each other space `list_spaces` returns, once. `pass` for the pin's
  page or exactly one match; `fail` for no match; `unknown` for several (name
  each by space and slug) or a failed read.
- `page-readable` (required): `get_page` on that page answers. `unknown` when
  the read failed or `page-located` did not pass.

With no page, the next action names `provision_knowledge_base` first, for an
organisation admin. A page that differs from an existing `teamDefaults` record
keeps the record; the report names the difference.

- Evidence: the page's space, slug and title. Never its content.

### 10. `task-issue-rule`

Tests: _agents are told to file the work they will do as tasks, not issues._
Scope: the repository.

An issue is a defect report that nobody is working on yet; work filed as an
issue is never claimed, tracked or closed by a merge. One group of
alternatives:

- `pack-skill` (alternative): the installed pack's `task-lifecycle` skill,
  section "Tasks, not issues". Absent when the pack is not installed.
- `agents-md` (alternative): the root `AGENTS.md`. Absent when there is none.
- `team-defaults` (alternative): the team-defaults page from check 9. Absent
  when check 9 found none; `unknown` when it exists and could not be read.

- Evidence: the file and line that states it, or the page's slug and heading.

### 12. `active-cycle`

Tests: _when the team plans in cycles, an active cycle covers the setup
project._ Scope: the project.

When the team-defaults page says tasks are planned in cycles, read
`list_cycles({ projectId: "<setup project>" })` and
`list_cycles({ allScopes: true })`.

- `pass`: an active cycle covers the setup project; or the page says nothing
  about planning in cycles (say so in the evidence).
- `fail`: the team plans in cycles and none covers the project. Owner: the
  project's lead; next action: create or start a cycle. Never pass this by
  default.
- `unknown`: check 9 is not `pass`, or a call failed.
- Evidence: the page's heading on cycles, and each cycle found with its state.

### 13. `cloud-sessions`

Tests: _Claude Code cloud sessions load this release of the pack._ Scope:
cloud sessions.

- In a cloud session (`CLAUDE_CODE_REMOTE` is `true`): `pass` when the plugin
  list shows this release; `fail` when it shows another or none.
- On a machine: `unknown`, `unknownReason: "deferred"`. Owner: `claude-owner`.
  Next action: the Claude organisation's Owner adds the pack, pinned to this
  release, to the organisation's managed settings in claude.ai (Organization
  settings › Claude Code › Managed settings), or each person adds the plugin
  to their own account at claude.ai/customize/plugins.
- In Codex: `unknown`, `deferred`, with "cloud use was not checked".
- Evidence: the plugin listing, or why it was not read.

### 14. `delivery-proven`

Tests: _a pull request with a task's key has moved that task in this
installation._ Scope: the repository.

- `pass`: the setup task moved to review or done when its pull request opened
  or merged (`get_task`); or a setup task of another repository of the same
  installation did, read from the setup epic with `list_epic_children` and
  `get_task`.
- `fail`: a pull request with the key opened, the task did not move after
  phase 4's reads, and the delivery health shows a failure. The next action
  names the likely reason: the repository not linked, or pull-request
  delivery off.
- `unknown`: no such pull request has opened yet, `deferred`; this includes the
  committed report, written before the setup pull request opens, and a run
  whose level opens none, which says it proved nothing. Also `unknown` when
  the task has not moved yet and the delivery health shows no failure:
  delivery may be pending, so the report says that, not that it failed.
- Evidence: the task key, its status and the pull request; and the delivery
  health from `list_github_integrations`, where `never_received` on a new
  repository is expected.

### 15. `knowledge-base`

Tests: _the organisation has a knowledge base agents can ask._ Scope: the
organisation.

Call `list_spaces({ knowledgeBaseOnly: true })`.

- `pass`: it lists a space marked `[KB]`.
- `fail`: it lists none. Owner: `organisation-admin`; next action:
  `provision_knowledge_base`.
- `unknown`: the call failed.
- Evidence: the space's slug.

### 16. `setup-epic-initiative`

Tests: _the setup epic is tagged to an initiative, so the coordinator sees the
setup tasks._ Scope: the organisation.

- `pass`: a connector read shows the setup epic's initiative.
- `fail`: a connector read shows the setup epic with no initiative.
- `unknown`: no read shows an epic's initiative. This is every run today:
  `get_task` prints a task's epic, never its initiative, so a missing line
  proves nothing. It is also `unknown` when there is no setup epic yet, or a
  call failed. Owner: `person`; next action: tag it, or check the tag in
  Project Tracker:
  `update_task({ projectId: "<project>", taskId: "<epic>", initiativeId: "<initiative>" })`. The setup
  creates no initiative itself.
- Evidence: the epic's key, and its initiative when a read showed one.

## The repository part

### 6. `agents-md`

Tests: _the root `AGENTS.md` tells agents where their work lives, which rules
to read and which pack release to use._ Scope: the repository.

- `pass`: it exists, and it has a Constellation section that says the team's
  work lives in Constellation, names the team-defaults page, and points at the
  pin `.constellation/skill-pack.json`; and a Specs section.
- `fail`: it is missing, or lacks any of these. Without sign-in it has no
  Constellation section, and this check is `fail` with sign-in as its next
  action.
- Evidence: the path and the line of each part it has, and which is missing.

### 7. `harness-files-defer`

Tests: _every agent's own root file defers to `AGENTS.md`._ Scope: the
repository.

- A root `CLAUDE.md` defers when it is a link to `AGENTS.md` or imports it with
  a line `@AGENTS.md`.
- A `.cursor/rules/` directory defers when one of its rules is always applied
  (`alwaysApply: true`) and tells the agent to read `AGENTS.md`.
- A root `.cursorrules` file never defers.

- `pass`: each of these that exists defers, or none exists.
- `fail`: one exists and does not defer.
- Evidence: each file found and how it defers.

### 11. `origin-head`

Tests: _`origin/HEAD` names the branch work integrates into._ Scope: the
repository.

Compare `git symbolic-ref refs/remotes/origin/HEAD` with the `HEAD` line of
`git ls-remote --symref origin HEAD`.

- `pass`: both name the same branch.
- `fail`: `refs/remotes/origin/HEAD` is missing or names another branch. Next
  action: `git remote set-head origin --auto`.
- `unknown`: the remote could not be reached.
- Evidence: both branch names.

### 17. `secret-scan`

Tests: _no secret was found in the repository._ Scope: the repository.

- `pass`: the scan found nothing.
- `fail`: it found one or more. Owner: `person`. Next action: for each
  finding, rotate the secret, remove it and rewrite history, or accept the
  risk with a reason, recorded in `.agentsetup/secret-scan.json`.
- `unknown`: no scan ran.
- Evidence: the scanner (or `patterns`), whether history was scanned, and the
  number of findings. Paths, lines and types are in `secret-scan.json`; never
  a value.

### 18. `toolchains`

Tests: _every tool a check command in `AGENTS.md` needs is installed here._
Scope: this machine.

- `pass`: each such tool answered `<tool> --version`.
- `fail`: one did not. Owner: `person`; next action: its official install
  route. `AGENTS.md` does not present its command as runnable.
- `unknown`: the repository has no check command the scan could find.
- Evidence: each tool with its version, or "missing".

### 19. `ci`

Tests: _CI runs the repository's check commands on pull requests._ Scope: the
repository.

- `pass`: a CI file runs on pull requests and runs the check commands
  `AGENTS.md` lists.
- `fail`: there is no CI file, or it runs none of them on pull requests.
  Owner: `repository-maintainer`.
- `unknown`: the CI configuration is not in the repository (such as a hosted
  pipeline set up elsewhere).
- Evidence: the CI file and the commands it runs; branch protection as read,
  or "not read".

### 20. `allowed-commands`

Tests: _later sessions can run the connector's read tools without a prompt._
Scope: the repository.

- `pass`: `.claude/settings.json` holds every tool of
  [`read-tools.json`](read-tools.json) under `permissions.allow`, as
  `mcp__plugin_constellation_constellation__<tool>`. In Codex, the lists were
  handed to the person: `unknown`, `deferred`.
- `fail`: the file did not parse, so the setup did not write it. Owner:
  `repository-maintainer`.
- Evidence: the file and the number of entries; whether
  `.claude/settings.local.json` was written and is ignored.

### 21. `skills-from-pack`

Tests: _the repository holds no copy of a pack skill; its skills come from
the installed pack._ Scope: the repository.

- `pass`: no skills folder of the repository holds a copy of a pack skill: a
  `SKILL.md` whose front matter carries `metadata.pack: constellation`. A
  skill the team wrote that shares a pack skill's name is not a copy: the
  repository's own skill comes first, so it is an overlap in the evidence,
  never a failure.
- `fail`: one holds a copy. Owner: `repository-maintainer`; next action:
  remove the copy in a pull request once the team agrees, as the overlaps
  list shows. The setup removes nothing.
- Evidence: each skill found, with its folder, and each overlap by name or by
  job with the user's skills and other plugins' skills.

### 22. `path-rules`

Tests: _each directory with separately tracked work has a path rule._ Scope:
the repository.

- `pass`: the repository maps to one project, so it needs none (say so); or
  the merged path rules are written and each resolves with
  `get_github_mapping`.
- `fail`: the repository is org-wide and the rules are not written: the write
  was refused twice, or the person is not an organisation admin. Owner:
  `organisation-admin`; next action: the merged set, listed in the report.
- `unknown`: the listing printed `Path rules revision: unknown`, or a call
  failed. The merged set is handed over.
- Evidence: each rule, and the revision read.

## Capabilities

The report ends with what the setup can do now, not with a score. Each
capability is `yes` only when every check it rests on passes, and `no`
otherwise:

| Capability                                                | Rests on checks |
| --------------------------------------------------------- | --------------- |
| `read-tasks`: can read the organisation's tasks           | 1, 2            |
| `file-task`: can file a task in a project                 | 1, 2, 5         |
| `claim-task`: can claim a task                            | 1, 2, 3         |
| `open-linked-pr`: can open a linked pull request          | 4, 5, 6, 11     |
| `close-by-merge`: can close a task by merging             | 4, 14           |
| `run-checks`: can run the repository's checks             | 18, 19          |
| `plan-in-cycles`: can plan in the team's cycles           | 9, 12           |
| `ask-kb`: can ask the knowledge base                      | 15              |
| `pack-here`: has this release of the pack on this machine | 8               |
| `pack-in-cloud`: has the pack in cloud sessions           | 13              |

There is no total, percentage or rating.

## The report

Show it in this order:

1. **Secret findings**, when any: path, line and type, with the three ways
   out. Never a value.
2. **Constellation**: checks 1, 2, 3, 4, 5, 8, 9, 10, 12, 13, 14, 15 and 16,
   with "configured" (check 4) and "delivery proven" (check 14) on separate
   lines.
3. **Repository**: checks 6, 7, 11, 17, 18, 19, 20, 21 and 22.
4. **Capabilities**, as above.
5. **Defaults taken**: each default the setup took instead of asking, with
   what it is, why, and how to change it afterwards.

For each check: what it tests, scope, when it ran, evidence, status (and why,
for `unknown`), owner and next action. Show each task key beside its pull
request.

The file, `.agentsetup/readiness.json`, holds the same, and is committed with
the setup pull request:

```json
{
  "schemaVersion": 1,
  "release": { "pack": "constellation", "version": "<this release>" },
  "assessedOn": "<UTC time>",
  "repository": "<owner/name>",
  "organisation": "<name, or null without sign-in>",
  "secretFindings": 0,
  "checks": [
    {
      "id": "project-mapped",
      "number": 5,
      "part": "constellation",
      "tests": "Tasks for this repository land in a project.",
      "scope": "path",
      "ranAt": "<UTC time>",
      "status": "fail",
      "inputs": [
        { "name": "repository-connected", "kind": "required", "result": "unknown" },
        { "name": "mapping", "kind": "required", "result": "fail" }
      ],
      "evidence": ["get_github_mapping <repo> path packages/api: org-wide"],
      "owner": "organisation-admin",
      "nextAction": "An organisation admin adds a path rule mapping packages/api to its project."
    }
  ],
  "capabilities": [{ "id": "file-task", "answer": "no", "checks": [1, 2, 5] }],
  "defaultsTaken": [
    {
      "what": "Readiness level",
      "value": "pull-request creation",
      "why": "Agents open pull requests and a person merges, the level the setup starts every team at.",
      "howToChange": "Edit the readiness section of AGENTS.md in a pull request."
    }
  ]
}
```

The example shows one check of twenty-two. A real report lists every check, in
the order of their numbers.
