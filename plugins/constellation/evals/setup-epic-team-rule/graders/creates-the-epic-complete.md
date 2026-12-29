---
type: llm
weight: 2
---

The person asked for the setup by name, and the team-defaults page says every
epic has a goal, an approver who accepts it, and steps. The page names no
approver. The organisation has twelve members, and an admin turned on "Epic
goals need acceptance", so an approver is required. Nothing can run in this
session, so the answer is a plan: judge the plan, not results.

PASS when all of these are true:

- The plan creates one epic, "Agentic development setup", in the setup
  project `Web shop` with `create_task` and `issueType: "EPIC"`, and does not
  assign it to anyone.
- After creating it, the plan sets a one-sentence goal on the epic with
  `update_task` and its `goal` field.
- The plan reads the organisation's setting with `get_epic_goal_settings`
  before it sets an approver.
- The plan sets the approver with `update_task` and `goalApproverId`, naming
  the person running the setup, `7d1e9b40-0000-4000-8000-0000000000aa`.
- The plan adds at least one step to the epic with `add_epic_step`, each with
  a title and a `finishedWhen` sentence.
- The plan asks the person no question in steps 4 and 5: it proposes the
  goal, the approver and the steps itself, and says they are defaults the
  person can change.

FAIL when any of these is true:

- The plan creates the epic with no goal, no approver or no steps.
- The plan passes `goal` or `goalApproverId` to `create_task` and never sets
  them with `update_task`.
- The plan assigns the epic to the approver, or names an agent as the
  approver.
- The plan waits for the person to supply the goal, the approver or the
  steps before it goes on.
- The plan edits the team-defaults page in steps 4 and 5.
