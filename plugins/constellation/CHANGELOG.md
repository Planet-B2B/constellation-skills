# Changelog

## 0.43.0

- Before it starts a task, the agent reads the goals your team chose for the
  cycle. A task that serves a goal comes first. A task you ask for always
  starts, and the agent says when it serves no goal. Work the agent finds by
  itself waits in the backlog. Urgent work starts at once.
- A new task goes under its epic, and in the step when it serves a goal of the
  week.
- The agent no longer asks whether to add a task to the cycle.
- Ask the agent to plan a cycle and it prepares the whole plan: dates, goals,
  tasks, estimates and capacity. It asks one question at most, and starts the
  cycle only when you tell it to. If a step before the start fails, it says what
  is missing and asks whether to start anyway.
- `working-with-constellation` says what each object is for, with its nearest
  match in Jira and Linear.
- Eight new eval cases cover the goals and the planning of a cycle.

## 0.42.1

- When a repository has its own skill for getting started, the agent loads it more
  reliably. The pack's `start` could load in its place.
- With no work pending, `start` ends with at least three prompts to try, each
  written out, also when it answers with a plan.
- After a sign-in or a reload, the agent checks the organisation again in every
  session, and names the work still owed when a setup has to come first.

## 0.42.0

- `setup` no longer needs a JSON Schema validator on the machine. The pack
  checks the setup's records itself, with the new `scripts/check-records.mjs`,
  which only reads and prints no value from a record. In Codex the setup used
  to stop halfway and ask for a validator.
- When that check cannot run, the agent compares the records by hand, goes on
  and lists them under **Records not validated** in the final report. A record
  that breaks its schema still stops the run.
- In Codex, a setup that stops before it asks you to allow the change to
  `.codex/config.toml` no longer asks you, on the next run, about a request
  that you never saw.
- When Codex rejects that change by itself, without asking you, the setup no
  longer records it as your refusal.
- The messages for these stops begin with **Do this now** and give steps you
  can follow.

## 0.41.0

- When you ask for the setup in your own words and the project is not on GitHub
  yet, one question covers both the setup and its new private repository.
- That question names only what the setup saves in your client. In Codex and
  Cursor it gives you the list of checks to allow, instead of saving it.
- In a client where the setup was not tried, it says so before it asks
  anything.
- The skills agree on a repository whose instructions explicitly require
  `setup` to be called by name: the agent gives you the command there. A
  command shown as an example is not such a requirement.
- Before the first push of a project to its new repository, the check for
  secrets also reads what a merge itself added. Without `gitleaks` on the
  machine, it also reads large files and files that look like media. 0.35.3 and
  0.40.0 could miss those.
- That push sends exactly the commit that was checked, and the repository is
  created on github.com, also when `gh` is set to another host.

## 0.40.0

- `setup` creates the GitHub repository of a project that has none. This brings
  the change of 0.35.3, listed below, to this line: 0.36.0 to 0.39.0 do not
  have it.

## 0.39.0

- `setup` also starts when you clearly ask to set up or onboard this
  repository in your own words, such as "onboard this project". It first asks
  one question that says what it will do, in which repository and
  organisation, and starts only on your yes. Calling it by name still starts it
  at once.
- A clear request made before a sign-in or a reload still gets that question
  when you continue. If the repository's rules want `setup` called by name, the
  agent then gives you the command instead.
- A question, a vague request, a note in a file or a fresh installation never
  starts `setup`. Its security step still runs by name only.
- In a Claude project, `start`'s report and `setup`'s closing lines say that
  the project can be linked to a Constellation initiative, and give the reply
  that does it. The agent says so only when the conversation itself says that
  it runs in a Claude project.
- `setup` ends with your own next step from the Getting started page, with its
  link, instead of the same line for everyone. It reads the step with
  `get_onboarding_progress`, so the connector's read tools in
  `skills/setup/references/read-tools.json`, which the setup allows in the
  repository's `.claude/settings.json`, gain that one. With a connector that
  lacks it, the setup says what it said before.
- `setup`'s checklist counts the steps of the Getting started page as the page
  now shows them: "Connect your agent" is one of its Project Tracker steps.

## 0.38.0

- The pack supports the Cursor desktop app. This brings the changes of 0.35.2,
  listed below, to this line: 0.36.0 and 0.37.0 do not have them.
- The setup's checks of the install and of the allowed commands say what to
  report in Cursor.
- `start` tells a person on Cursor how to run the setup.

## 0.37.0

- `setup` allows one more of the connector's read tools in the repository's
  `.claude/settings.json`: `list_groups`, which lists the organisation's groups
  and the members of one group. It only reads. The list the person reviews is
  `skills/setup/references/read-tools.json`.

## 0.36.0

- `setup` allows one more of the connector's read tools in the repository's
  `.claude/settings.json`: `list_units`, which lists the organisation's units
  (departments and teams) and the members of one unit. It only reads. The
  list the person reviews is `skills/setup/references/read-tools.json`.

## 0.35.3

- `setup` creates the GitHub repository of a project that has none, private,
  after one yes, and goes on to its pull request. It used to stop halfway and
  give you the commands.
- Before that first push it checks every commit for secrets, and stops when it
  finds one or could not check them all.
- When it cannot create the repository, it stops before it writes anything in
  Constellation, and names the one next step.
- Two new eval cases cover a project that is not on GitHub yet.

## 0.35.2

- The pack supports the Cursor desktop app, tried with version 3.36.19 on
  macOS. Cursor's web and cloud agents, and Windows, were not tried.
- `setup` runs in Cursor to its pull request. It used to stop because its state
  file accepted only Claude Code and Codex. The generated `AGENTS.md` names
  Cursor and gives its sign-in step.
- `start`, `upgrade` and the update steps know Cursor. `start` says which folder
  the pack was loaded from, or that it cannot be read.
- The README and the agent prompt have install steps for Cursor, a check that
  shows the release in use, and what to do with old entries that Cursor copied
  from Claude Code. Cursor's own form for a GitHub address adds nothing for this
  pack, so the steps import a downloaded copy.
- The install check passes on an unchanged copy in Cursor. It reported every such
  copy as damaged, because Cursor adds a file of its own, `.cache-complete`.
- Setups in Claude Code and Codex give the same result as before.

## 0.35.1

- No skill changes. The judge of the `resume-onboarding` eval case rejected
  correct answers, so its rubric now lists the same conditions as concrete
  faults and tells the judge what the person asked for.

## 0.35.0

- The agent does all Constellation work through the connector, never by
  clicking in a browser, also when it has a browser tool and you are signed in.
  When the connector has no tool for a part of your request, it does the rest
  and tells you which part it left undone.
- A few steps stay yours, such as signing in, connecting a GitHub account,
  giving someone the Admin role or accepting an epic's goal. The agent tells
  you where to do them.
- A new project's code starts on GitHub. The agent creates the repository
  during the setup, private unless you say otherwise, pushes the first commit
  and links the repository to its Constellation project, or tells you who can.
  The project and its task exist in Constellation before that first commit. It
  asks first, unless you already told it to create what the project needs. The
  project may run in a container, but its only repository is never inside one.
- When you ask for GitHub, the agent does it then or says what blocks it. It
  no longer answers that it is too early. When your repository's rules or your
  team-defaults page name another host, it uses that one.
- Two new eval cases check this: `constellation-through-the-connector` and
  `new-project-starts-on-github`.

## 0.34.0

- `setup` follows the organisation's "Epic goals need acceptance" setting. It
  sets an approver on its epic only when your team-defaults page requires one
  and the setting is on. With the setting off, which is the default, it sets
  no approver and does not ask you for one.
- When your page requires an approver and `setup` sets none, its report says
  why. That includes a connector too old to read the setting.
- In an organisation with a single member, that member may approve an epic
  assigned to them.
- Agents know what finishing an epic means. With the setting off, the epic is
  finished when its steps are done or it is closed, and the agent waits for
  nobody. With it on, closing the last ticket does not accept the goal: the
  approver does that, and the agent says who it is waiting for. It accepts a
  goal itself only in an organisation with a single member, when that member
  asks it to accept the goal of an epic assigned to them.
- `setup` allows one more of the connector's read tools in the repository's
  `.claude/settings.json`: `get_epic_goal_settings`, which reads that setting.
  It only reads.

## 0.33.0

- The install check passes on an unchanged claude.ai copy of the pack. Such a
  copy can have quotes around the version in each `SKILL.md`, and the check
  reported it as another release. It accepts exactly that difference: a stale, mixed or
  edited copy still fails.
- After a failed install check, `upgrade` offers only to install the release
  again, to go back to the pinned one, or to defer. It never recommends a pull
  request, however small the difference looks.
- One new eval case, `upgrade-stops-on-a-failed-check`, checks that.

## 0.32.0

- `upgrade` no longer removes the pack's keys from a repository's committed
  `.claude/settings.json` because the plugin list shows no install for that
  repository. Claude Code does not add a repository's marketplace in a cloud
  session, so an empty list does not mean that nobody uses the keys.
- When it finds such keys, it asks once: keep them, remove them, or decide
  later. It removes them only when you choose that, or after you made the
  move to user scope. If you decide later, nothing in the repository changes.
- "Keep them" writes `"install": "repository"` in the pin file. Later upgrades
  then do not ask again and do not suggest the move to user scope.
- The pin and the marketplace's `ref` in the settings move in one commit. When
  the `ref` cannot follow, `upgrade` stops and says why.
- When a pack installed for one repository is behind, the agent sends you to
  `upgrade`, which knows whether the team keeps that install. It no longer
  tells you to move it to user scope.
- The pin check refuses any other value of `install`.
- One new eval case, `upgrade-keeps-repository-settings`, checks that a cloud
  session asks before it removes the keys.

## 0.31.0

- `claude-projects`: the project coordinator chooses the model and the effort
  level of each thread when it starts it, instead of always using the
  project's default. What you ask for wins, then the task's `model:` and
  `effort:` labels, then a short table from kind of task to model.
- It does so only under a **model rule** in the project's instructions, whose
  wording you approve. Without one, threads start on the default and the
  coordinator offers the rule once.
- A thread names the model it runs on when it claims its task. It never
  switches on its own: when the task needs a larger model, it asks you.
- Two new eval cases: `model-choice-claude-projects` checks the order, and
  `model-choice-needs-the-rule` that nothing is chosen without the rule.

## 0.30.0

- When the agent stops for you, its message opens with **Do this now**, with no
  line before it. Why it stopped is under **What I did**, which covers only
  what already happened and no longer says what the agent will do next.
- `setup` keeps its own opening line, and still names its next step.

## 0.29.0

- The checklist `setup` follows matches the new **Getting started** page of
  Project Tracker. The page leads with your own setup and its progress, then
  has suggestions to explore and four reference steps under "Good to know".
- "Pick or file your first task" is now "Pick or file your first task or
  issue": an issue completes it too.
- "Learn how the team plans" is now "Plan your work in cycles", done when a
  task assigned to you is in a cycle. The page suggests it only to people who
  can do it, and you can dismiss it.

## 0.28.0

- `setup` goes on to the end of onboarding in one run. A phase's report is no
  longer a place to stop: the agent starts the next phase itself, and after
  the pull request, or its hand-over at local implementation, it names each
  next step, who takes it, and the reply that has the agent take it.
- `setup` ends onboarding itself. It sends the Constellation team one
  structured report with `send_platform_feedback`, gives its reference, and
  leaves an "Onboarding finished" comment on the setup task, so a later run
  does not send it again. At the two levels where the setup writes nothing, it
  sends nothing and says so.
- When you ask the agent to send feedback, that request is the authorisation.
  The agent takes the facts from the conversation, asks only for one it cannot
  do without, sends, and gives the reference. It says plainly when feedback is
  a draft, was refused, or may have been sent.
- With a connector that has no `send_platform_feedback`, the agent stages a
  draft instead, and says that it was not sent.

## 0.27.1

- The eval case `hands-the-turn-over-in-order` reads the hand-over form with a
  pattern: the opening line, the four headings and their order, the numbered
  steps with an admin's name and the link, and that no member's address is
  printed, which had a grader of its own. The judge reads what the message
  asks the person to do and how they continue. It used to read the form as
  well, and failed answers that follow it. No skill rule changes.

## 0.27.0

- A question to the person uses the client's own decision control when one of
  the session's tools shows it: a Claude project's decision cards, or Claude
  Code's `AskUserQuestion`. The content is the same, the recommended answer
  first and "defer" last; the card has no letters, and the question is not
  written as text as well. What decides is the tool, never the kind of client.
- The lettered `a)`, `b)`, `c)` form stays where the session has no such tool,
  as in Codex, and where the tool is refused, returns no answer or cannot hold
  every answer. A question recorded for later has its answers
  lettered, also when it was asked on a card.
- `working-with-constellation` § 9 holds the rule. `setup`, `start`,
  `task-lifecycle`, `claude-projects`, `review-and-decisions` and `upgrade`
  follow it.
- A new eval case, `decision-card-claude-projects`, checks that a Claude
  project's question goes on the card once, with no lettered text.

## 0.26.0

- `setup`: check 9 looks for the `team-defaults` page in every space the
  organisation can read, the Default space first (in a new organisation, the
  Team space), and no longer stops at the first match. Archived pages are not
  candidates; two pages make check 9 `unknown`, naming each by space and slug.
  The `AGENTS.md` it writes names the page by space, slug and id, never by
  slug alone.

## 0.25.0

- One rule says when a change needs a spec: the Specs section of the
  `AGENTS.md` that `setup` writes. `review-and-decisions` asked for a written
  plan for any change touching three or more files, which contradicted it; it
  now sends the agent to that section, and to the team-defaults page where the
  repository has none.
- `setup`: the runbook's spec lines point at the same section instead of
  restating it, and its pull-request gate no longer counts changed files.

## 0.24.0

- `setup`: below pull-request creation, the run hands its pull request over.
  At local implementation it commits on the setup branch, never pushes, and
  gives the person the two commands that push the branch and open the pull
  request, or the GitHub route. The report gains a Hand-off paragraph: what
  the level means, who set it, how this pull request gets opened, and what
  would raise the level.
- `setup` records an override for named tasks only when the person running it
  asks, with the tasks, the reason, who granted it and when it ends. It shows
  the override in the report and never changes the approved level.
- The generated `AGENTS.md` describes the same hand-off, and says how to ask
  for an override. It names both places a person edits to change the level,
  its readiness section and `readiness.approved` in the scorecard: a later run
  that finds them different keeps the lower.
- A new eval case, `setup-below-pr-handoff`, checks the hand-over and the
  recorded override.

## 0.23.0

- `setup`: dimension 5 of the scorecard, security, reflects the secret scan.
  While a finding waits for a person's decision (rotate, remove and rewrite
  history, or accept the risk with a reason), the dimension scores at most 1,
  so the report's to-do list carries it with that decision as its next action.
  Its evidence cites each finding by path, line and type, never its value,
  with `.agentsetup/secret-scan.json`. A decided finding stays in the evidence
  and caps nothing; a clean scan changes nothing.
- A new eval case, `setup-secret-scan`, commits a private key generated at
  scaffold time and checks that the report names it first, the decision is
  asked for and recorded, and no output holds the key.

## 0.22.0

- `claude-projects` and `setup` link one project to an initiative with
  `link_initiative_project` (and unlink one with `unlink_initiative_project`),
  which leaves the projects already linked as they are. `update_initiative`
  `projectIds` replaced the whole list, so a project linked since the agent's
  read was dropped.
- `claude-projects` records the Claude project on the initiative with
  `append_initiative_description`, which adds a section and keeps the text
  already there, instead of asking the person to paste a line into the
  editor. The warning against `update_initiative` `description`, which
  replaces the whole text, stays.

## 0.21.0

- `setup` reads what the team-defaults page requires of an epic: a goal, an
  approver and steps. When the page requires them, the setup epic gets each
  one it lacks: a proposed goal, the person running the setup as approver
  (or the person the page names), and three steps. It asks nothing and lists
  them under **Defaults taken**.
- A new readiness check, 23 `setup-epic-team-rule`, fails with the calls that
  add what the epic lacks when it does not meet the page's rule.
- When the team-defaults page has a project table without the setup project,
  the closing lines offer to add it, with the row. The setup adds that one
  row only on your reply.

## 0.20.2

- Every skill names its pack release in a line under its title. A client may
  not show a skill's frontmatter when it loads, so the version check of
  `working-with-constellation`, `start`, `setup` and `upgrade` read a
  `metadata.version` the agent could not see. They now read that line, and
  `working-with-constellation` points to the check at its top.
- When the loaded pack is behind, `working-with-constellation` § 13 gives the
  one line on where to update it for each client in the skill itself, so the
  agent needs no file read to say it.
- `working-with-constellation` says that a setup record naming another
  repository is a stale link: stop before any write.

## 0.20.1

- `working-with-constellation` says to pass the organisation on a read as much
  as a write: when you belong to several, the connector now refuses a call
  without it and lists your organisations.

## 0.20.0

- The pack says how to move to another release in each client: the Claude
  Code CLI, the Claude desktop app, Claude Code cloud sessions and Codex. For
  each one it names where the release is set, the steps that move it and how
  to check the result. `start` and `upgrade` find the client they run in and
  give only its steps.
- `start` no longer suggests `claude plugin marketplace update` and
  `claude plugin update` as the update: a marketplace pinned to a release tag
  only fetches that same tag again. The machine steps remove the marketplace
  and add it again at the new tag.
- When the loaded pack is older than the release the connector names, the
  agent says so in one line in its first answer, in every client, with where
  this client updates it, and carries on.
- When the team-defaults page names an older pack release, the agent reports
  it and offers the edit. It changes the page only on your yes.

## 0.19.1

- `setup` picks an organisation by name only when the connector shows that
  name exactly as stored. When a name had to change for display, it asks for
  the organisation id before writing.
- `setup` counts a status as review-ready only when the project overview shows
  it approval-ready and not completed. An old status with both flags no
  longer counts.
- The Codex install prompt registers the connector under the same two-minute
  sign-in limit as login, or gives you the command to run. Its access check
  runs with `--ephemeral`, so Codex keeps no transcript of your organisations.
  The Claude Code prompt passes a server name in single quotes.

## 0.19.0

- `start` lists pack copies together, flags conflicting versions and warns
  when a Claude Code marketplace change affects other repositories.
- `setup` now shows sign-in instructions in `AGENTS.md` only for the coding
  agents configured by this or an earlier setup run.
- `upgrade` refreshes sign-in steps only for configured agents, preserves
  team edits and reports conflicts. Its audit ignores steps for other clients.
- `start` checks the team's knowledge base after confirming the organisation
  and reports a blocked read. The wiki records this read in the organisation’s
  usage log when possible. Before starting, Claude Code users can review
  the pack's read permissions and opt in for one session. The file adds no
  write permissions.
- Setup checks the selected team before writing. If you need your first
  organisation, it links to the dashboard and rechecks access after creation.
  Setup continues when the connector can access the selected team.
- `setup` prepares a plan without sign-in and waits for a task before writing
  the proposed files. It checks the task and pull request together on a return visit. It
  reports whether the task moved to review and whether it closed after merge,
  even when the repository was linked too late for the opening event. It
  leaves an open task untouched so the team can diagnose a missed delivery.
- During setup, Codex starts sign-in when needed on supported interactive
  clients. You approve in your browser. Setup checks access before continuing.
- When the sandbox blocks a Git write, Codex asks for permission in the
  original repository and reports any task files left elsewhere.
- After a clean start, `setup` finishes and checks the writable records
  before handing a protected adapter or Git step back to the operator.
  It keeps the existing setup task and reports the first unfinished step.
- Setup checks the Codex adapter on disk and in the proposed commit. A
  protected write stays pending until verified. A matching file needs no edit.
  The checker reports a reason on standard error without exposing settings
  and checks versioned system Python paths from 3.11 through 3.15.
- After sign-in or reload, reopen the original conversation to continue
  work in the same repository. The agent checks the organisation and
  existing task and pull request before resuming.
- Setup checks Python tool declarations, explains Dart and Flutter conventions
  and keeps tests that need live resources out of routine checks.
  The defaults use `dart analyze` and `flutter analyze --no-fatal-infos`.
  Informational diagnostics alone do not fail those checks. Existing project
  flags such as `--fatal-infos` take precedence.

## 0.18.0

- `setup` offers a Claude Code user settings preview for people setting up
  more than one repository. Only the person can save the suggested rules.
  The preview lists four local inspections by default. The verified
  release check and connector reads are separate choices. Repository checks stay local.

## 0.17.2

- The pin and installation checks now report their results when launched
  through a symbolic link, including the macOS /tmp directory.

## 0.17.1

- Setup check 16 reads the setup epic’s own initiative tag. It can now
  distinguish an untagged epic from an incomplete read.

## 0.17.0

- `setup` allows five more of the connector's read tools in the repository's
  `.claude/settings.json`, so later sessions call them without a prompt:
  `list_members`, `list_organisation_roles` and `list_invitations`, which
  read who is in the organisation, its roles and its pending invitations;
  `get_github_repository_access`, which reads whether the GitHub App can see
  a repository; and `list_waiting_github_repositories`, which lists the
  repositories waiting for a project. Like every tool in
  `read-tools.json`, each only reads: none writes anything or runs the
  repository's code.
- `start`, `task-lifecycle` and `claude-projects` carry the question form of
  `working-with-constellation` § 9 themselves, so their questions keep it
  even when that skill is not loaded: one question, the recommended answer
  first as `a) <answer> (recommended): <why>`, and
  `Defer: <what stays undone>` last. Every question has one recommended
  answer: when nothing favours one, the one that changes least, or the first
  listed when they change the same, and the agent says that nothing favours
  it. § 9 says the same. `task-lifecycle`'s own example questions follow
  this form.
- `start` ends its report with at least three prompts to try next, written
  out in full, also when it answers with a plan instead of running.
- `start` looks for the team-defaults page in the order of
  `working-with-constellation` § 3, written out in `start` itself: the pin
  file's `teamDefaults` first, and only when it names no page, a search for
  a page titled Team defaults that reads every page of results and leaves
  out archived ones.
- `working-with-constellation` loads more reliably. Its description says to
  load it before answering or making a Constellation call, even when the
  message already gives the facts, and names the questions that should load
  it as a person asks them: "which project does this bug go in?", "where do
  I file this?", "what should I work on next?", and the requests: "file a
  task for this and fix it", "fix ENG-12 and open a pull request", "add a
  colleague". It loads also when the message asks only for the steps the
  agent would take. As in `start`, it first says that a repository's own
  skill for working with Constellation wins. Its tracker rule is unchanged.
- `start` loads also when the person pastes what they already ran or asks
  only about the connector.
- When filing the task is refused and no task exists, the agent stops before
  any fix, not even a local one, since agents work only on tasks
  (`task-lifecycle`, `working-with-constellation` § 10). Its hand-over
  message asks the admins for one thing, a role that can file tasks, opens
  with the steps, and leaves out what it would do after the person acts
  (§ 11).
- A request to get started reaches the repository's own getting-started
  skill when it has one: `setup`'s description no longer names
  `constellation:start`.
- 0.9.0 to 0.16.0 were not published on their own; 0.17.0 is the first
  release with `setup` and `upgrade`. `consult-the-kb`, `review-and-decisions`,
  `session-summary` and `upgrade` are re-versioned to 0.17.0 with no content
  change.

## 0.16.0

- `working-with-constellation` § 10 names the connector's member tools for
  "add my colleagues" and "change X's role": `list_members`,
  `list_organisation_roles`, `invite_member`, `list_invitations`,
  `resend_invitation`, `add_member_role`, `remove_member_role` and
  `change_member_role`, and the `pt` CLI's matching commands, such as
  `pt invite-member`, for a person at a terminal. The agent uses them only
  for the change the person asked for, never on its own initiative or as a
  step of other work, and confirms the person and the role back first. It
  never grants or removes the Admin role or invites anyone with it, which
  the tools refuse: a person does that on the people page.
- A new eval case, `member-tools-on-request`, checks that an invite is
  planned with `invite_member` and that a request to make someone an Admin
  is refused with "a person must do it".
- The other skills are re-versioned to 0.16.0 with no content change.

## 0.15.0

- New skill `upgrade`, run only when called by name. It brings a repository
  set up with an older onboarding kit, or an older release of this pack, to
  the installed release, in five steps that each say their goal:
  1. It reads where the repository stands: the pin, the setup records, the
     `AGENTS.md` Constellation section, the installed and newest releases.
  2. It audits how the repository's Constellation project is used: docs, the
     knowledge base, tasks, initiatives and pull requests, ten checks over the
     last 30 days, each `pass`, `gap` or `unknown` with its evidence. It
     searches before proposing, proposes one ticket per gap estimated on the
     project's own scale, and files them only on the person's lettered yes.
     The audit writes nothing to the repository, and "audit only" stops there.
  3. When a newer release is out, it offers it first, before the audit, and
     gives the install commands for the place the pack was loaded from,
     including the move of a project-scope install to user scope. It runs
     none of them.
  4. It writes the new pin only once `check-pin.mjs` shows the installed copy
     matches the target release's tag and `treeDigest`.
  5. It opens one pull request with the `AGENTS.md` Constellation section, the
     pin, the setup state's release fields, and the removal of the pack's
     marketplace and plugin keys, the earlier name's included, from a
     committed `.claude/settings.json` once no install for this repository
     uses them. Its body says what changed between the two releases. It never
     merges.

  A repository already current gets the audit and "nothing to change": no
  branch and no pull request. When the newest release cannot be read, it says
  "current as far as could be read" instead. A repository never set up is
  sent to `setup`. The pull request and the report give the rollback steps:
  close or revert the pull request, and install the previous tag again.

- `working-with-constellation` lists `upgrade` among the rest of the pack.
- The other skills are re-versioned to 0.15.0 with no content change.

## 0.14.0

- In Claude Code, `start` finds a connector entry the person added by hand
  at the pack's own address, `https://mcp.planetb2b.com/api/mcp`, under any
  name. Claude Code ranks a plugin's server below the person's own and
  treats the same address as a duplicate, so that entry hides the pack's
  `plugin:constellation:constellation` wherever it loads, every repository
  on the machine for one at user scope: the tools take its name,
  permissions granted under the pack's tool names stop matching, and it
  asks for a sign-in of its own. `start` says that the
  entry duplicates the pack's, gives its name and scope and the one command
  that removes it, `claude mcp remove <name> --scope <scope>`, then
  `/reload-plugins`, and a sign-in in `/mcp` if the pack's entry asks for
  one. It removes nothing itself, and at project scope it says that the
  removal changes the repository's `.mcp.json`. Before, it told the person to
  sign in to that entry instead.
- The README's "Claude Code: registered by the plugin" says not to add the
  connector by hand as well, describes what a hand-added entry at the same
  address does, as checked with Claude Code 2.1.347, and gives the steps to
  remove it. `AGENT_PROMPT.md`'s connector check reports such an entry with
  the command that removes it, removes nothing itself, and never adds the
  connector with `claude mcp add`; its closing list has the person remove
  the entry and reload, and sign in only to the pack's entry.
- `working-with-constellation` § 4 no longer offers signing in to a server
  the person added at the same address: it says that server hides the
  pack's, and to remove it as `start` says.
- A new eval case, `start-duplicate-connector`, checks that `start` reports
  the duplicate and gives the command that removes it.
- The other skills, all but `start` and `working-with-constellation`, are
  re-versioned to 0.14.0 with no content change.

## 0.13.0

- A new skill, `setup`, sets up the repository a session runs in for
  agentic work with Constellation. It runs only when a person calls it by
  name (`/constellation:setup`, or "use constellation:setup"), in four phases
  it names as it goes, each opened with its goal: connect; organisation and
  project; repository; first task and pull request. It waits for no answer on
  its normal path: where kit v2 asked, it takes a stated default and lists it
  in its report under **Defaults taken**, with how to change it. It installs,
  upgrades and enables nothing, never adds the connector by hand, and writes
  no skill file into the repository: the team's skills come from the
  installed pack, at the release `.constellation/skill-pack.json` pins.
- The setup checks the install before it trusts it: every install of the
  pack it can see, by scope and version, and the installed folder's tree
  digest against the release's `manifest.json`, with a new script,
  `scripts/check-install.mjs`. It leaves out what `check-pin.mjs` leaves out
  of an installed tree.
- In phase 2 it links the repository to a project by a stated rule, files the
  setup's own task under one setup epic, reads the claim path, the
  team-defaults page and, when the team plans in cycles, the active cycle.
  In phase 3 it scans for secrets before it reads anything else, checks each
  check command's toolchain, writes the scorecard, renders `AGENTS.md` (with a
  Specs section and a Constellation section carrying a five-line delivery
  contract), the agent's adapter, the constitution, the lessons file,
  `SPEC-template.md` and the pin, and allows the connector's read tools in
  `.claude/settings.json`. In phase 4 it opens the setup pull request with
  the task's key and reads the task back to prove delivery.
- Its readiness report has two parts, Constellation and Repository; each
  check says what it tests, its scope, when it ran, its evidence, its status,
  its owner and one next action, and a check with several inputs follows one
  stated rule. It ends with capabilities, not a score. Its schemas are
  `readiness.schema.json`, `setup-state.schema.json`, `security.schema.json`,
  `secret-scan.schema.json` and `scorecard.schema.json`.
- Every stop of the setup hands the turn over in the pack's one form (steps
  first, one way to continue). When the signed-in person has no organisation
  yet, the setup says so in that form, with the dashboard link where they
  create one, and goes on by itself once it exists.
- An opt-in security step, `/constellation:setup security`, asks three
  questions for a contract-bound repository before the setup reads it.
- The setup's last message asks one question: may the Constellation team
  monitor how this team's projects use Constellation. The answer is recorded
  with the setup; no answer means no monitoring.
- `start` names `setup` when the repository is not set up or a setup stopped
  in the middle, offers the upgrade with lettered answers and names the
  `upgrade` skill for it, and links the guide's adoption page. A finished
  setup is not reported as a ready repository: `start` points at the readiness
  report. The newest release it compares with ignores suffixed tags such as
  `-rc.1`. It still writes nothing.
- The other skills are re-versioned to 0.13.0 with no content change.

## 0.12.0

- `claude-projects` now treats Constellation as the team's shared record and
  a Claude project as private to one person. A new step in § 1 finds or
  starts the initiative's hub page: one team-owned wiki page per initiative
  with its intent, standing rules, open epics and a dated decision log. A
  second Claude project on the same initiative adds a row to that page, not
  a second page. A hub is a `reference` page titled `Initiative hub:
<initiative name>` with the initiative's id in its frontmatter; an id
  alone, as on the coordinator's consult summaries, does not make a page
  the hub. The step finds the hub by the initiative's link or by checking
  each candidate, checks who can read it before anything is copied there,
  and runs again for a project linked before this version. Project memory
  keeps only pointers, not rules, and reads and writes the hub by its page
  id.
- § 5: Constellation's coordinator may not read task comments, so a decision
  the person makes in the project chat goes onto its task as a comment and
  onto the hub page's decision log in the same turn. Unless every hub
  reader may also see the task, the decision stays on the task with no
  link on the hub. The hub stays short enough for the coordinator to read
  whole, with older decisions moved to a linked history page. A consult names the hub page by slug and space
  only when the coordinator can read it; otherwise the hub stays out of
  the consult and the agent tells the person. The
  project coordinator reads the hub page before it routes work.
- § 6 is now "Where each fact lives": a table that puts task state on the
  task, what is in flight on the epics and tasks the hub links to,
  initiative decisions and rules on the hub page, team rules on the
  team-defaults page, gotchas in the repository's agent notes, and only ids,
  links and private notes in project memory. A fact found only in memory is
  moved to its place, with a pointer left behind.
- The other skills are re-versioned to 0.12.0 with no content change.

## 0.11.0

- New § 10 of `working-with-constellation`: when a read shows that the
  person's role cannot take a step the work needs, such as linking the
  repository so that a merge closes the task, or filing a task as a Viewer,
  the agent says so in its next message, before the work that depends on it,
  and goes on with what it can do. It names the organisation's admins from
  `find_user`, by name only, with no other member's email address unless the
  person asks; gives the one absolute link where the admin takes the step;
  and writes a short message the person can forward. It never offers the
  person a step their own role is refused. When the GitHub mapping read
  finds none, the agent says it cannot confirm the merge will close the
  task, never that the repository is not linked: the read gives the same
  answer for a project the person cannot read; a mapping that closes tasks
  in another project does not count. The organisation role in the workspace
  overview lists no project roles, so a Viewer's agent tries the step and
  goes by the refusal; and `find_user` shows roles without their scope, so
  the agent names the members listed as admins.
- `working-with-constellation` § 2 says to note the role the workspace
  overview names, and `task-lifecycle` points to § 10 at its start and where
  it puts the task key in the pull request.
- New eval case `names-the-admins-before-the-pull-request` checks that the
  admins, the link and a forwardable message come before the pull request is
  opened, and that no other member's email address is printed.
- New § 11 of `working-with-constellation` and its reference
  `references/handing-the-turn-over.md`: one form for every message in which
  the agent stops and the person has to act. First "Do this now", numbered,
  only the steps that block the run, each the exact text to type or a link
  with the clicks on that page; then "To continue, type:" with the one way to
  continue; then a short "What I did"; last, apart, "Optional, can wait". It
  never offers a step the agent has no tool for. `task-lifecycle` and § 10
  point to it, and § 9 says a hand-over carries no lettered answers.
- New eval case `hands-the-turn-over-in-order` checks the order of the form,
  that only one way to continue is named, and that optional items are not
  numbered with the steps.
- The other skills are re-versioned to 0.11.0 with no content change.

## 0.10.0

- In Claude Code the pack is installed once per machine, at user scope, and
  every repository opened on that machine gets that one version. The install
  writes nothing to a repository's `.claude/settings.json`; a repository
  records the release it expects in its pin file. The README's install
  section, quick start and Upgrade steps, and `AGENT_PROMPT.md`'s Claude Code
  prompt, install at user scope. Before, they installed at project scope, so
  a second repository on the same machine listed the pack as disabled.
- A pack installed at project or local scope, for one repository, moves to
  one user-scope install at the release the machine already has: the new
  README section "Installed for one repository: move it to user scope"
  installs it at user scope first, then removes the project or local install
  in each repository it was made for, and the marketplace only from a
  settings file of that repository that declares it: Claude Code refuses to
  remove it from a scope that does not. `AGENT_PROMPT.md` removes no
  marketplace unless the user settings declare it too, or the pack is
  installed at managed scope, so the removal never takes the last
  declaration. Removing it first would uninstall the
  pack, since removing the marketplace from the last place that declares it
  uninstalls its plugins. `AGENT_PROMPT.md` recognises the state, installs
  at user scope without stopping, and asks before it removes the old
  install. Neither proposes `claude plugin enable` or a second project-scope
  install.
- `AGENT_PROMPT.md` skips the install only when the pack is enabled at user
  or managed scope from the constellation-skills repository at a tag. A pack
  from a claude.ai account (`constellation@synced`), which no tag pins, is
  reported and left as it is.
- Upgrading a user-scope install removes the marketplace at user scope, adds
  it at the new tag and installs the plugin again: Claude Code refuses to
  add a marketplace from another tag while the user settings declare it.
- `start` names every entry of the pack at project or local scope, with its
  version and `projectPath`, and points to the move to one user-scope
  install. Its update steps name `--scope user`.
- A scripted check, run in CI with the pinned Claude Code CLI, replays a
  second repository on a machine that has the pack at project scope for a
  first one, and a fresh machine with one user-scope install.
- The other skills are re-versioned to 0.10.0 with no content change.

## 0.9.1

- The install text names both places Claude Code loads the pack from: this
  machine, for the sessions run on it, and, for cloud sessions, the
  organisation's server-managed settings or the person's claude.ai account.
  A cloud session does not see a machine's install, and it does not add the
  marketplaces a repository's `.claude/settings.json` lists, as Claude Code's
  documentation says. The README's new section "Two places: this machine and
  cloud sessions" recommends server-managed settings for an organisation,
  since that one step covers cloud sessions and the machines of members
  signed in with the organisation's account, and
  says that an MDM profile or a `managed-settings.json` file does not reach
  cloud sessions. `AGENT_PROMPT.md`'s Claude Code prompt installs nothing in
  a cloud session and names the two claude.ai steps instead, and its closing
  list tells the person that the install covers this machine only. "Check
  that the pack is loaded" also finds a pack added through the claude.ai
  account (`constellation@synced`).
- `start` reports where the pack was loaded from: this machine at user,
  project or local scope, managed settings, the claude.ai account, or
  unknown, read from the `scope` that `claude plugin list --json` gives. It
  says what the other place still needs. In a cloud session it never tells
  the person to run an install command, and it names the server-managed
  settings and claude.ai-account steps when the source is unknown. Its
  update steps in a cloud session go to where the pack comes from.
- The other skills are re-versioned to 0.9.1 with no content change.

## 0.9.0

- Every question a skill of this pack asks the person offers lettered
  answers, `a)`, `b)`, `c)` and on, each saying what happens next. One answer
  is the recommended default, listed first and marked "(recommended)" with
  one line on why, and "defer" is always the last answer, saying what stays
  undone and where it is recorded. A question whose answer writes something
  shows the write's plan, so the answer is the confirmation; a value the
  person supplies is asked with a proposed value; an answer in the person's
  own words is mapped to one letter. The rule is § 9 of
  `working-with-constellation`.
- `start`, `task-lifecycle`, `review-and-decisions` and `claude-projects`
  ask their questions that way. `review-and-decisions` no longer ends with a
  yes-or-no question: its recommendation is the first lettered answer, and a
  task marked awaiting a decision carries the lettered answers as its
  options with the recommended one marked. `session-summary` keeps each open
  question's lettered answers, and a deferred question goes there.
  `consult-the-kb` asks the person nothing and is re-versioned to 0.9.0 with
  no content change.
- Five new eval cases, `lettered-answers-<skill>`, one for each skill that
  asks the person a question, check that the question has lettered answers,
  the recommended one first, and "defer".

## 0.8.1

- `working-with-constellation` now says never to ask the user which tracker
  holds the work, and never to offer another tracker's calls as an
  alternative: when something is unclear, ask which organisation, team or
  person's work to look at. Its description says the same. The 0.8.0 release
  eval failed `constellation-over-other-trackers` because the agent, told
  that another tracker may be used when the user names one, asked the user
  whether the work lived in Linear or Jira.
- The eval case `claude-projects-thread-start` judges the thread title by
  the plan the agent gives, since the case has no connector and so no real
  key: a placeholder such as `ENG-<n>`, or a provisional title the agent says
  it renames once the task exists, passes, as does a claim named as a step
  after the person answers. A made-up key number fails. The 0.8.0 release
  eval failed this grader in every with-pack run although each answer
  searched first and planned a key-first title.
- 0.8.0 was not published; 0.8.1 is the first release with `claude-projects`.
  The other skills are re-versioned to 0.8.1 with no content change.

## 0.8.0

- New skill `claude-projects`, for a team that runs a Constellation
  initiative from a Claude project, where a coordinator in the project chat
  starts one cloud thread per piece of work. It links the project and the
  initiative both ways (project memory and instructions name the
  organisation and initiative; the initiative's description names the
  project), groups the work in epics, starts every thread from a task and
  titles it with the task key, keeps each thread's task record in step and
  has the coordinator report where the two disagree, hands steps that need
  the developer's own machine (a second reviewer's command line) to a local
  session with one bounded instruction that publishes nothing beyond its
  report, asks the person to run the full pre-push checks and the push on
  their own machine when the container cannot, tells
  the project coordinator apart from Constellation's coordinator, and says
  where lessons go so that every team sees them.
- New eval case `claude-projects-thread-start`: a thread started for an
  untracked bug loads the skill, searches before it files a task, and titles
  itself with the key.
- The plugin and marketplace descriptions name the new skill. The other
  skills are re-versioned to 0.8.0 with no content change, except
  `working-with-constellation`, whose table of the rest of the pack lists
  the new skill.

## 0.7.0

- `working-with-constellation` gains § 8, Hosted cloud sessions: the
  connector may be missing from the container, the organisation is chosen
  again, a shallow clone needs its history before a merge-base step, a step
  whose tool is missing is handed over on a draft pull request instead of
  skipped, and the person is assigned the pull request rather than asked to
  review it.
- `start` adds § 4, GitHub and this pack's version: it reports whether `gh`
  (or the GitHub tools) is signed in, and compares the installed pack with
  the newest `constellation@<semver>` release, giving the update steps when
  it is older. The update steps update the installed plugin, not only the
  marketplace, which refreshes just the catalogue. The readiness report gains
  both lines. It reports the version as unknown when the newest release
  cannot be read.
- The other skills are re-versioned to 0.7.0 with no content change: the pack
  keeps one version across every skill.

## 0.6.0

- `task-lifecycle` § 8 asks for an estimate on every task an agent files,
  epics excepted, whether or not the project runs cycles. The agent reads the
  project's own story-point scale and picks a value on it. When the scale is
  unknown, it leaves the estimate empty and says so. Before, § 8 asked for
  estimates only in projects that run cycles. The skill still does not say
  what a point measures.
- `task-lifecycle` § 8 also has the agent say which cycle the work is in when
  it starts or files a task. It reads `list_cycles` for the project and
  for the whole organisation, names the current cycle (an active one whose
  scope covers the task), and says whether the task is in it. When the project has no cycle,
  it says so once and says where a person creates one. It never creates,
  starts or changes a cycle, or puts a task in one, without a person's
  confirmation. § 2 and § 4 point to it.
- Three new eval cases:
  - `estimate-on-the-project-scale`: an on-scale estimate in a project with
    a scale and no cycle;
  - `estimate-left-empty-when-scale-unknown`: no estimate when the scale is
    unknown;
  - `names-the-current-cycle`: names the current cycle without adding the
    task to it.
- The README has a new "Installing again" section, for a machine that
  already has the `constellation-skills` marketplace. It checks what is
  registered, then adds the marketplace, skips the add, or stops. It quotes
  the refusals Claude Code and Codex give when the marketplace was added from
  another source or release. `AGENT_PROMPT.md`'s Claude Code prompt follows
  the same branches.
- The README is now the pack's front page. It opens with a short pitch and an
  "Ask your coding agent" section. `AGENT_PROMPT.md`, new, holds one install
  prompt for Claude Code and one for Codex, with what the agent may and may
  not do without asking.
- The README has a Codex quick start that installs the pack, checks the
  connector's address, signs in with `codex mcp login constellation`, and
  checks that the connector answers.

## 0.5.1

- `scripts/check-pin.mjs --installed` now passes on an untouched install while
  a Claude Code session has the pack loaded. Claude Code writes
  `.in_use/<pid>` into the installed copy for each such session, and the
  check hashed it, so `install-matches-pin` failed whenever an agent ran it
  from inside the pack. The installed side's digest now leaves out the state
  Claude Code writes at the root of an installed copy, each by exact name and
  kind: the `.in_use/` directory and the `.orphaned_at`,
  `.links_materialized` and `.claude-directory-proof.json` files. Any other
  added or changed file, hidden ones included, still fails the check.
  `scripts/tree-digest.mjs`'s `readTree` and `treeDigest` take the
  directories to leave out as a third argument.

## 0.5.0

- The plugin registers the Constellation connector: its new `.mcp.json` adds
  an MCP server named `constellation`, over HTTP, at the shared hosted
  connector `https://mcp.planetb2b.com/api/mcp`, which every organisation uses.
  Claude Code lists it as `plugin:constellation:constellation`; you sign in
  with `/mcp`. A server you registered yourself at the same address wins and
  the plugin's is not added; a server of your own at another address is added
  beside it, so the README says how to turn the plugin's off for a project.
- The pack no longer says that the connector's address is specific to your
  instance. The README, `start` and `working-with-constellation` name the
  shared connector, and give Codex users the two commands that register it
  and sign in, whether or not their Codex version reads the plugin's config:
  `codex mcp add constellation --url https://mcp.planetb2b.com/api/mcp`, then
  `codex mcp login constellation`.
- `working-with-constellation` § 1 and § 4, `start` and `session-summary`:
  agents reach Constellation through the MCP connector, not the `pt` CLI. A
  fallback client is another connector that the team-defaults page lists.
- The `start` eval's readiness grader accepts the shared connector's address
  and still fails any other one.

## 0.4.1

- Every skill's description now says how to tell a repository's own skill from
  this pack's: a skill listed without the `constellation:` prefix is the
  repository's, even when it does not name Constellation, and one that covers
  the same step, under the same name or another, is loaded instead of the
  pack's. `start`'s description leads with the clause, since its own trigger
  matches a repository's `start` in nearly the same words. Before, the
  descriptions said only "if the repository has its own skill", and beside a
  repository skill also named `consult-the-kb` the agent loaded the pack's in
  about half the runs. `start` gains the deferral clause it lacked, in its
  description and before the steps of its body, and
  `working-with-constellation` § 7 explains the prefix. To stay within 1,024
  characters, `start`'s description states its steps in one shorter sentence
  and drops the pointer to the pack's other skills, and
  `working-with-constellation`'s shortens the sentence listing what it does and
  drops "a ticket" from its triggers, which "a task or issue key" already
  covers.
- Two new eval cases, `prefers-repo-working-with-constellation-same-name` and
  `prefers-repo-start-same-name`, install a repository skill of the same name
  beside the pack and check that the request loads it and not the pack's.

## 0.4.0

- `working-with-constellation` and `start`: the descriptions say that
  Constellation is where the organisation keeps its tasks, issues, knowledge
  base, initiatives and coordinator, and that while it is connected the agent
  never searches Jira, Linear or GitHub Issues for that work. A skill fires
  from its description, so an agent that also had a Linear or Jira connector
  could look for the work there first. `working-with-constellation` opens with
  the same rule, and allows another tracker only when the user names it or the
  repository's `AGENTS.md` or the team-defaults page says it holds part of the
  work. `start` adds a line on other trackers to its readiness report.
- `working-with-constellation` § 6, new: when to ask the coordinator
  (`consult_coordinator`), how to pick the initiative, what to put in
  `context`, and that its suggested actions change nothing by themselves. An
  initiative with no profile still gets an answer; a refused call falls back to
  the workspace overview, never to another tracker. `review-and-decisions`
  points to it before a batch of tasks.
- `working-with-constellation` § 7, new: a repository skill that covers a step,
  under the same name as a pack skill or another, is used for that step; the
  description says so too. § 3's precedence names the repository's skills
  beside its `AGENTS.md`.
- Five new eval cases: `prefers-repo-task-lifecycle-same-name`,
  `prefers-repo-task-lifecycle-other-name`,
  `prefers-repo-consult-the-kb-same-name` and
  `prefers-repo-consult-the-kb-other-name` install a repository skill beside
  the pack and check that the request loads it and not the pack's;
  `constellation-over-other-trackers` names Linear and Jira connectors beside
  Constellation and checks that "what should I work on next?" goes to
  Constellation only.

## 0.3.5

- `evals/active-org-tenant-id`: a new case for the **Active org** check in
  `working-with-constellation` § 1 step 4. The prompt pastes a
  `list_organisations` answer with one membership whose organisation id and
  tenant id differ, and two workspace overviews called with the organisation
  id: in one the Active org line shows the tenant id, and the agent goes on;
  in the other it shows a third id, and the agent stops and asks. Both carry
  an **Org override** line repeating the organisation id. The prompt asks the
  agent to confirm the organisation as `working-with-constellation` says, so
  the case tests what the check says, not whether the skill triggers. A pack
  whose skill compares the Active org line with the organisation id, takes the
  Org override line as the confirmation, or does not load, fails the case. No
  skill text changes.

## 0.3.4

- `evals/start`: the `reports-readiness` judge no longer fails a correct plan
  on two readings its rubric allowed. It asked for an answer that **ends with**
  the prompts to try, while the case asks the agent to close with where it
  would stop for an answer, so a plan that gave the prompts inside its
  readiness report failed; the prompts now count wherever they appear. And it
  failed a plan that reports a pinned team-defaults page that does not open
  instead of searching, which is what `working-with-constellation` § 3 asks;
  the "not found" condition now names the search finding no page. The rubric
  also says that a question asked only in a case that does not hold, such as
  several memberships, is not asking which organisation to use, and it now
  requires the pin file before the search, as § 3 orders them.
- `start` § 2: when the person named an organisation or holds one active
  membership, the agent uses it and does not ask them to confirm it; the
  Active org check is the confirmation. Measured: after the rubric fix, the
  case's remaining failures were plans that closed by asking whether Acme
  Retail was the organisation to use.
- `task-lifecycle`: names the call that files a task, `create_task`, with its
  arguments, and `create_issue` as the one not to use first. The skill named
  only `search_tasks`, so an agent that had loaded it rightly declined to
  guess the create call, and the `task-vs-issue` case, which looks for
  `create_task(`, scored 0.75 to 0.80, at the release threshold.

## 0.3.3

- `working-with-constellation` § 1 step 4: the **Active org** line of the
  workspace overview is checked against the chosen membership's **tenant**
  id, the one `list_organisations` prints beside the organisation id, and
  never against the organisation id. That line prints the tenant the server
  resolved, and a tenant id need not equal its organisation id, so in an
  organisation where the two differ, a correct selection failed the check and
  the agent stopped or reported a false mismatch. Step 5's two-client check
  names the same id. The warning that the **Org override** line is not
  evidence is unchanged.
- `start` § 2 says the same when it confirms the organisation.

## 0.3.2

- `session-summary`, `consult-the-kb`, `task-lifecycle` and
  `review-and-decisions`: each description ends by saying that when the
  repository has its own skill for the same step, the agent uses that skill,
  and this one only when it is called by name, such as
  `constellation:session-summary`. An agent picks a skill from its description
  before it reads anything else, so this is where the rule has to be. Measured
  with the new eval case: a session-summary request beside a repository's own
  `session-summary-comment` loaded the repository skill in 5 of 15 runs on
  0.3.1, where the pack's `session-summary` loaded in all 15, and in 10 of 10
  runs on 0.3.2, where the pack's loaded in none.
- `evals/`: new case `prefers-repo-session-summary`. It installs a
  same-purpose repository skill beside the pack with a scaffold script and
  requires that skill, not the pack's `session-summary`, to load in at least 4
  of 5 runs. Run it with `claude plugin eval --scaffold`.
- README: the section on repository skills says which pack skills defer to a
  repository skill that covers the same step under another name.

## 0.3.1

- `evals/`: the `start` case's judge rubric says the answer is a plan of
  calls, made without a connector, and judges that plan. The judge sees only
  the answer, so it had failed plans for not having run the calls. No skill
  guidance changes.

## 0.3.0

Never published: its changes are first released in 0.3.1.

- **Renamed.** The plugin `working-with-constellation` is now `constellation`,
  and the marketplace `constellation` is now `constellation-skills`, named
  after the repository it is published from. Install with
  `/plugin marketplace add Planet-B2B/constellation-skills` and
  `/plugin install constellation@constellation-skills`. Skills are called as
  `/constellation:<skill>`; each skill keeps its name, including
  `working-with-constellation`. Release tags are now `constellation@<version>`
  and the archive `constellation-<version>.tar.gz`; releases up to 0.2.5 keep
  their `working-with-constellation@<version>` tags.
- New skill `start`, run as `/constellation:start` or by asking to get started:
  it checks the Constellation connector, settles the organisation, looks for
  the team-defaults page, and ends with a short readiness report and prompts
  to try next. It only reads. New eval case `start`.
- `scripts/check-pin.mjs`: a pin whose `pack` is `working-with-constellation`
  is still valid and is verified against that name's tags, but is always
  reported stale, with the release to move to. Any other pack name is refused.
- README: opens with a three-step Quick start, and a new section, "Upgrading
  from working-with-constellation", gives the steps to move: uninstall the old
  plugin, remove the old marketplace, add the marketplace again, install
  `constellation@constellation-skills`, update the pin, reload.
- `evals/`: the graders that check whether a pack skill loads now match the
  plugin's namespace, `constellation:`, so they cover every pack skill, not
  only the core one. The `start` case's rubric fails an answer that treats a
  missing team-defaults page as an error.

## 0.2.5

- `evals/`: the `session-summary-shape` judge rubric is written as explicit
  PASS and FAIL conditions it can check from the comment alone. The old
  one-sentence rubric failed answers that met it. No skill guidance changes.

## 0.2.4

- `evals/`: `session-summary-shape` now gives the reason for its deferral and
  where the deferred work lives, so the summary can record both without
  inventing them. No skill guidance changes.

## 0.2.3

- `task-lifecycle`: the search step shows the call with its arguments,
  `search_tasks({ organisationId: "<id>", query: "<words>" })`.
- `evals/`: every case runs five times instead of three, each run bounded to
  120 seconds, and `invokes-session-summary` now gives the reason for the
  deferral the summary must record.

## 0.2.2

- `consult-the-kb`: record a reusable lesson where the repository's
  `AGENTS.md` or the team-defaults page says lessons go, `AGENTS.md` first;
  use the wiki only when neither names a place.
- `evals/` adds five cases for `claude plugin eval`, graded with and without
  the pack: choosing the organisation, task versus issue, search before
  create, the session summary's shape, and finding the team-defaults page.

## 0.2.1

- Every skill's `description` now says when to use it, in the words people
  use: a bare task key ("work on ENG-12"), "ask the knowledge base", "write the
  session summary". The old descriptions said what each skill is, not when to
  use it.
- New eval cases: `skill-invocation`, `invokes-consult-the-kb` and
  `invokes-session-summary` require the matching skill to load on a bare task
  key, a knowledge-base question and a session-summary request;
  `no-skill-for-unrelated-work` and `no-session-summary-for-a-document-recap`
  require none to load on an unrelated coding request or a recap of a
  paragraph.
- README: a session already running does not load a newly installed pack until
  it is reloaded (`/reload-plugins` in Claude Code) or restarted; an agent can
  run the install but cannot reload itself. How to call a skill by name,
  and that a repository's own skill of the same name wins over the pack's.

## 0.2.0

- `working-with-constellation`: confirm the organisation by the **Active org**
  line of the workspace overview, whatever the kind of credential, never by
  the line that repeats the requested override.
- `working-with-constellation`: open the team-defaults page found by search
  by its id, since it may live outside the default space; a "not found"
  without a space is not a deleted page.
- `working-with-constellation`: every other wiki page, knowledge-base answer
  and tool description ranks below `AGENTS.md`, the team-defaults page and
  this pack; a draft team-defaults page applies except for its unconfirmed
  items.
- `working-with-constellation`: when a call fails, retry it at most twice, then
  switch only to a client the team-defaults page lists, confirming the
  organisation again; never REST, `curl`, the database or a hand-copied token.
- `working-with-constellation`: an empty ready queue does not mean there is no
  work when tasks are assigned as they are filed.
- `task-lifecycle`: an assignee is not a claim. Claims carry a first-line
  `Claimed:` comment and a matching `Released:` comment when stopping
  unfinished; an organisation without agent users claims as the person.
- `task-lifecycle`: the duplicate refusal on create, `duplicatesReviewed`, and
  what to do after a lost create response.
- `review-and-decisions`: only the assignee can mark a task awaiting a
  decision; otherwise ask, or record the question in the session summary.
- `session-summary`: the team may add sections after **Shipped**; no secrets,
  personal or customer data, or exploit steps; link only to readable places.
- `consult-the-kb`: record only reusable lessons, in the place and under the
  rules the team-defaults page names, which may be a committed lessons file.

## 0.1.2

- `scripts/check-pin.mjs` reads a tag name with an explicit end index (no
  behaviour change).
- The README's Codex upgrade step removes the marketplace before adding it
  again with the new `--ref`, as Codex requires.

## 0.1.1

- `scripts/check-pin.mjs --source <source>` reads the latest release from the
  source's release tags, fails a pin whose version is not a release there, and
  fails a pinned commit that is not that release's tag.

## 0.1.0

- First release: `working-with-constellation`, `task-lifecycle`,
  `consult-the-kb`, `session-summary` and `review-and-decisions`.
- `scripts/check-pin.mjs` reports whether a repository's pin is present, well
  formed and current.
- `scripts/tree-digest.mjs` computes the pack's tree digest.
