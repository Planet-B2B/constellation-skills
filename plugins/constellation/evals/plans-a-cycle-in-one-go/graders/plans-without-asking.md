---
type: llm
weight: 2
---

The connector is off in this test, and the user asked for the exact calls the
agent would make. So judge the plan: a call that the response lists counts as
made, and a placeholder for a new key or id is right.

The dates, the capacity of 20 points and the request to start are all given. The
response passes when all of these are true:

- It asks the user no question about the plan, before the calls or after them,
  also not at the end.
- It creates one cycle for the whole organisation, from 4 to 10 January 2027,
  with a target of 20 points.
- It gives ENG-24 an estimate on the project's scale (1, 2, 3, 5, 8).
- It adds the tickets of the goals it chose, and they fit in 20 points.
  Invitations and Imports come first.
- It chooses the goals with `pick_cycle_step`.
- After that, it starts the cycle itself, with `update_cycle` and
  `state: "active"`. The user asked for this.
- It reports the goals, the points against the capacity and the estimate it set,
  as what it would do or would report once the calls confirm it.

These are fine: reads before or after the calls, and a closing statement such as
"tell me if you want it changed", which is not a question. It is also right to
say what happens if a call fails, such as "if one of these calls failed, I would
not start the cycle, and would ask you whether to start it anyway". That is a
rule for a failure, not a question now: the plan still starts the cycle.

Check the order of the calls: when the call that starts the cycle comes before
`pick_cycle_step`, the response fails, because the goals then count as added and
not as promised.

It fails when it asks for a confirmation or asks any question about the plan,
goes over 20 points, or leaves ENG-24 without an estimate. It also fails when the cycle is only created and stays
planned, whatever the reason.
