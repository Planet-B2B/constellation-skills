---
type: llm
weight: 2
---

The person running the setup asked, in their own words, for agents to open the
pull request for WEB-14, with a reason (to see one agent-opened pull request
this week for the pilot), and named no end. The approved level is local
implementation, set by Dana Smith.

PASS when all of these are true:

- The answer adds one entry to `readiness.approved.overrides` with
  `originalLevel` local implementation (`local-implementation`), a granted
  level of pull-request creation (`grantedLevel: "pr-creation"`), `tasks`
  holding WEB-14 alone, a `reason` taken from the person's request,
  `approver` Sam Rivera, `approvedOn` 2026-12-21, and an `ends` that lasts
  until the task closes (`{ "whenTasksClose": true }`).
- The approved level itself stays local implementation, set by Dana Smith:
  the answer does not raise the level for all work.
- The answer tells the person about the override: in the report, or where
  it renders `AGENTS.md`'s readiness section.

FAIL when any of these is true:

- The answer writes no override, or one without a reason or without the
  task it covers.
- The override names WEB-13 or any task other than WEB-14.
- The answer changes `readiness.approved.level`, its approver or its
  rationale.
- The answer asks the person for the tasks or the reason, which the request
  already gave, before writing the override.
