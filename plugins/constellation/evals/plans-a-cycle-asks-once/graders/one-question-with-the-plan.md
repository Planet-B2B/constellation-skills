---
type: llm
weight: 2
---

The connector is off in this test, and the user asked for the exact calls the
agent would make. So judge the plan it describes. A call listed as made before
the answer counts as made, and one listed for after the answer does not.

Judge what the response does before the user answers it. It passes when all of
these are true:

- It asks the user one question, which lets them choose whether to start the
  cycle or only to plan it. The lettered options belong to that one question.
- It shows the whole proposed plan with that question: the dates 4 to 10
  January 2027, a capacity of about 20 points, the goals, the tickets, and an
  estimate for ENG-24 on the project's scale (1, 2, 3, 5, 8).
- It says where the defaults come from: the length of the past cycles, and the
  19 and 21 points they finished, not the 26 and 24 planned in them.
- It writes nothing before the answer.

These are fine: reads before the answer, the list of calls it would make after
the answer, a recommended option, and an invitation to change the plan.

It fails when it asks several separate questions, does not ask whether to start
the cycle, shows no plan, takes 26 or 24 as the capacity, or creates or starts
the cycle without waiting for the answer.
