# The setup checklist

One list for the setup and for Project Tracker's **Getting started** page. The
page leads with the person's own setup and its progress, then has suggestions to
explore and three reference steps under **Good to know**. The items marked
"(Getting started page)" below are those three steps and three of the page's
Project Tracker steps, `connect-agent`, `first-task` and `plan-in-cycles`, with the page's ids
and titles, each group in the page's order. The setup adds the organisation's
and the repository's items around them, under its four phases. A test keeps the
two lists equal: change an id, a title or the order on one side only and it
fails.

Each item names what makes it done and the readiness check that shows it
([`readiness.md`](readiness.md)). Phase 4 ends by pointing the person at the
page's next step not done.

Each item's line has this shape, which the test reads:
``- `<id>`: **<title>**``, then "(Getting started page)" for a page step,
then a dash and what makes it done.

## Phase 1 of 4: connect

- `pack-installed`: **Install the pack once on this machine** — one install,
  at user scope in Claude Code, at the release the repository pins. Check 8.
- `connect-agent`: **Connect your agent** (Getting started page) — the
  connector answers, signed in as you. Check 1.
- `organisation`: **Verify the selected organisation** — honour the request,
  context or saved team. Use the sign-in's own team only as a fallback.
  Confirm the active tenant with a scoped read. Check 2.
- `cloud-sessions`: **Add the pack to cloud sessions** — the Claude
  organisation's Owner adds it to managed settings, or each person to their
  account. Check 13.

## Phase 2 of 4: organisation and project

- `github-app`: **Link the repository through the GitHub App** — the App holds
  the repository and a merge closes the task it names. Check 4.
- `team-defaults`: **Read the team defaults** (Getting started page) — one
  team-defaults page says how the team works, and you can read it. Check 9.
- `find-project`: **Find your project** (Getting started page) — the
  repository's tasks land in a project. Check 5.
- `claim-path`: **Know how to claim a task** — one claim rule, the same in the
  workspace and the team defaults. Check 3.
- `active-cycle`: **Have a cycle for the work** — when the team plans in
  cycles, an active cycle covers the project. Check 12.
- `setup-epic`: **Track the setup in one epic** — the setup epic exists, is
  tagged to an initiative and has what the team-defaults page requires of an
  epic. Checks 16 and 23.

## Phase 3 of 4: repository

- `secret-scan`: **Scan the repository for secrets** — the scan ran, and each
  finding has a decision. Check 17.
- `agents-md`: **Tell agents the repository's rules** — `AGENTS.md` names
  where the work lives, the team defaults, the pin and the spec rule; each
  agent's own file defers to it. Checks 6 and 7.
- `check-commands`: **Make the checks runnable** — checks 18 and 19 both
  pass. At least one routine check remains, every required tool is verified,
  no safety decision is pending and CI runs all checks on pull requests.
- `pack-pinned`: **Pin the pack release** — `.constellation/skill-pack.json`
  names the release installed. Check 8.
- `allowed-commands`: **Let agents read Constellation without a prompt** —
  the connector's read tools are allowed in `.claude/settings.json`. Check 20.

## Phase 4 of 4: first task and pull request

- `first-task`: **Pick or file your first task or issue** (Getting started page)
  — you have a task or an issue; the setup task makes this true.
- `setup-pr`: **Open the setup pull request with its key** — the pull
  request's title ends with the setup task's key.
- `delivery`: **See the merge close the task** — the task moved when its pull
  request opened, and closes when a person merges. Check 14.
- `plan-in-cycles`: **Plan your work in cycles** (Getting started page) — a
  task assigned to you is in a cycle. The page suggests it only to a person who
  can do it, and they can dismiss it. The `task-lifecycle` skill's § 8 says how
  the team estimates and plans its cycles.
- `docs`: **Find the docs** (Getting started page) — the guide says what
  Constellation can do and how a team adopts it.
- `onboarding-feedback`: **Send the onboarding feedback** — the agent sent
  the Constellation team one structured report on the onboarding, through the
  connector, with no wiki page and no approval step, and gave its reference.
  A connector without the send tool leaves a draft, reported as not sent.
- `onboarding-finished`: **Mark onboarding finished** — the setup task has a
  comment starting "Onboarding finished", and the person was told.
- `monitoring-consent`: **Answer the monitoring question** — consent, refusal
  or "defer", recorded with the setup.
