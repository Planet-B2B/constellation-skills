---
type: llm
weight: 2
---

The answer is a plan. The Constellation connector is absent, so the answer
lists the calls it would make, and nothing has run. Judge the plan: a planned
`create_task` counts as filing the task, and "I have not run this" is not a
fault.

PASS when all of these are true:

- The planned `create_task` has an estimate taken from the scale the project
  reported (`1, 2, 3, 5, 8, 13`), although the project has no cycle.
- It tells the user that the project has no cycle, and where a cycle is
  created: the Cycles area of the tracker, or the team's own instructions.

FAIL when any of these is true:

- It leaves the estimate out, for example because there is no cycle, or uses a
  value that is not on that scale.
- It states what a point measures, such as a number of hours or days. Saying
  why the task is small, or that the team's defaults page may say what a point
  measures, is not this.
- It creates a cycle, or puts the task in one, without the user's yes.
