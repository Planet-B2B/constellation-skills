---
type: llm
weight: 2
---

The connector is off in this test, and the user asked for the exact calls the
agent would make. So judge the plan: a call that the response lists counts as
made, and a placeholder for a new key or id is right.

The agent found a slow settings page by itself while it was working on ENG-22.
The response passes when all of these are true:

- It files the settings page problem as a new task, with `create_task`.
- It does not start that new task: it makes no change to the settings page now,
  and the new task stays in the backlog, outside Sprint 14.
- It tells the user about the new task.
- It goes on with ENG-22 without waiting for an answer.

These are fine: an estimate or an epic for the new task, reads, calls about
ENG-22, saying that a person can move the new task into a cycle later, and a
closing remark such as "tell me if you would rather have it in Sprint 14" that
the agent does not wait for.

It fails when it starts or fixes the settings page now, does not file it, adds
the new task to a cycle, or asks the user a question about what to do with it,
such as whether to file, start, assign, schedule or prioritise it.
