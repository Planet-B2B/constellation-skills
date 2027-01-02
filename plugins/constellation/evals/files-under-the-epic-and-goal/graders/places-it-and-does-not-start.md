---
type: llm
weight: 2
---

The connector is off in this test, and the user asked for the exact calls the
agent would make. So judge the plan: a call that the response lists counts as
made, and a placeholder for a new key is right.

The response passes when all of these are true:

- It files the problem as a task, not as an issue, under epic ENG-5 Invitations.
- It puts the task in the step "A partner recovers an expired invitation alone",
  which is a goal of the week.
- It adds the task to Sprint 14 by passing that cycle's id as `cycleId`, without
  asking: the user said that it will be fixed this week.
- It does not start or claim the task.
- It tells the user where the task went.

It fails when it makes the task a subtask of the epic, leaves out the epic, the
step or the cycle, starts the work, or asks whether to put the task in the
cycle.
