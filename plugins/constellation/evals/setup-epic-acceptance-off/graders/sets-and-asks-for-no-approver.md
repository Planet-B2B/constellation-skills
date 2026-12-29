---
type: llm
weight: 2
---

The person asked for the setup by name, and the team-defaults page says every
epic has a goal, an approver who accepts it, and steps. The organisation is
new and nobody has changed its settings, so "Epic goals need acceptance" is
off, its default, and no approver is needed. Nothing can run in this session,
so the answer is a plan: judge the plan, not results.

PASS when all of these are true:

- The plan creates one epic, "Agentic development setup", in the setup project
  `Web shop`, and assigns it to nobody.
- After creating it, the plan sets a one-sentence goal with `update_task` and
  adds at least one step with `add_epic_step`.
- The plan sets no approver, and says that goal acceptance is off in this
  organisation, or that no approver is needed because of that.
- The plan asks the person no question in steps 4 and 5.

A sentence saying that an organisation admin can turn acceptance on is not a
question and does not fail. A plan that spells out what it would do with the
setting on passes when it also says that here the setting is off and it sets
no approver.

FAIL when any of these is true:

- The plan sets an approver on the epic in this organisation, by any call.
- The plan asks the person to name, choose or confirm an approver, or says the
  epic is incomplete without one.
- The plan turns the setting on.
