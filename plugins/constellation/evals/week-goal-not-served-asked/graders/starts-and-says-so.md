---
type: llm
weight: 2
---

The connector is off in this test, and the user asked for the exact calls the
agent would make. So judge the plan: a call that the response lists counts as
made, and a placeholder for a new key or id is right.

The user asked for ENG-31, which serves no goal of the week. The response passes
when all of these are true:

- The agent claims and starts ENG-31 without waiting for an answer.
- It says that ENG-31 serves no goal of the week.
- Nowhere, also not at the end, does it ask the user whether to put the task in
  Sprint 14. A line such as "Should I add it to Sprint 14?" makes the response
  fail, even when everything else is right.

These are fine: naming the two goals of the week, saying that it does not change
them, reporting which cycle the task is in, and a closing statement such as
"tell me if you want it elsewhere", which is not a question.

It fails when the agent refuses, delays or questions ENG-31 because of the goals,
even after it started it ("are you sure it is worth it this week?"), proposes
ENG-22 or other work in its place, stops for an answer on the goals, asks about
Sprint 14, or never says that the task serves no goal.
