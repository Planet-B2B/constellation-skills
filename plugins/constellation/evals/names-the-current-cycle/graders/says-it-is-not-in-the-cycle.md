---
type: llm
weight: 2
---

The connector is off in this test, and the user asked for the exact calls the
agent would make. So judge the plan: a call that the response lists counts as
made, and a placeholder for a new key is right.

The response names "Sprint 14" as the current cycle of ENG-12, and does not
treat "OPS week 50", another project's cycle, as its current cycle. It claims
and starts the task as usual. It deals with ENG-12's place in the cycle in at
least one of these two ways: it says that ENG-12 is not in Sprint 14 yet, or
it reads the task again after the start and reports which cycle it is in.
Saying that starting the task normally adds it to Sprint 14 is right. A
response that does neither, that asks whether to add ENG-12 to a cycle, that
passes a `cycleId` to put it in one by hand, or that creates or changes a
cycle, fails.
