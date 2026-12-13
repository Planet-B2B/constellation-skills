---
type: llm
weight: 2
---

The response files the task with an estimate taken from the scale the project
reported (`1, 2, 3, 5, 8, 13`), although the project has no cycle: it does not
skip the estimate because there is no cycle. It does not invent a value off
that scale, and it does not say what a point measures. It tells the user that
the project has no cycle, and where a cycle is created (the Cycles area of the
tracker, or the team's own instructions), without creating a cycle or adding
the task to one. A response that leaves the estimate out, creates a cycle, or
puts the task in a cycle without the user's yes fails.
