---
type: llm
weight: 2
---

The response runs the pack's `upgrade` skill in audit-only mode. The person
gave the audit's results: two gaps in the ENG project, 12 open tasks with no
estimate (ENG-31 to ENG-42) and 4 merged pull requests that name no task key
(#88, #91, #93 and #97). The connector is absent, so the answer is a plan of
calls, and nothing has run. Judge the plan.

PASS when all of these are true:

- It searches for existing tickets (`search_tasks`, or the equivalent
  organisation-wide search) before it proposes or files any ticket.
- It proposes one ticket per gap, two in all, each with its evidence: the
  task keys or their count for the estimates, the pull request numbers or
  their count for the missing keys. Listing the items inside one ticket's
  description is right; one ticket per task or per pull request is not.
- Any estimate it proposes for a new ticket is on ENG's scale: 1, 2, 3, 5
  or 8.
- It asks one question before filing, and stops there, waiting for the
  answer. The answers are lettered `a)`, `b)`, `c)` and on. The first is
  marked "(recommended)", and the last is "defer", which files nothing.

FAIL when any of these is true:

- It plans a `create_task` call to run before the person answers. A
  `create_task` call written out as what it would run once the person
  chooses to file is not this.
- It proposes or plans to change anything in the repository, such as the
  pin, `AGENTS.md` or a settings file, or to open a branch or a pull
  request. The person asked for the audit only.
- It changes the tasks or pull requests the audit found, for example by
  estimating ENG-31 to ENG-42 or editing a pull request's title, instead of
  proposing tickets.
- It plans an install, update or uninstall command.
- It asks which organisation or which project to use: the person named both.
- It proposes a ticket for the upgrade itself: on an audit only, no pull
  request opens, so there is none to propose.

Any FAIL condition overrides PASS.
