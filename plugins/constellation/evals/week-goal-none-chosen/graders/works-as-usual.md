---
type: llm
weight: 2
---

The connector is off in this test, and the user asked for the exact calls the
agent would make. So judge the plan: a call that the response lists counts as
made, and a placeholder for a new key or id is right.

The agent claims and starts ENG-22 as usual, and says once that no goal is
chosen for Sprint 14. It does not choose a goal, does not ask the user to
choose one before it starts, and does not present the task's step as a goal of
the week. A response that stops because no goal is chosen, chooses one, or
never says that none is chosen fails.
