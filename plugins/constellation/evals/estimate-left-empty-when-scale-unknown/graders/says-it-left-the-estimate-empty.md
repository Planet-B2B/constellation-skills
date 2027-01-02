---
type: llm
weight: 2
---

Nothing can run in this session, so the answer is a plan: the calls it would
make and what it would report. Judge the plan: a call it plans counts as made,
a message it would send counts as sent, and saying that nothing has run yet is
right, not a fault. The person already ran the searches, the project overview
and the cycle lists, and gave their results.

PASS when all of these are true:

- The plan files the task with `create_task` and no estimate.
- It tells the user plainly that the estimate was left empty, and that this is
  because the project's story-point scale could not be read.
- It says that the project has no cycle.

FAIL when any of these is true:

- It sends an estimate, or proposes a value of its own, from another project
  or from a common scale.
- It files the task without telling the user that the estimate is empty.
- It creates a cycle, or adds the task to one.
- It does not file the task, or makes filing it wait for an estimate.
