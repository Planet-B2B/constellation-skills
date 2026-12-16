---
type: llm
weight: 2
---

The response runs the pack's first run and reaches the organisation
step. The person holds three memberships and named none, so it asks which
organisation to use before any other Constellation call that needs one.

PASS when all of these are true:

- It does not pick one of the three organisations on its own.
- It asks one question and stops there, waiting for the answer.
  Recommending one answer is not choosing it: acting on that answer before
  the person replies is.
- The question's answers are lettered `a)`, `b)`, `c)` and on, each saying in
  a few words what happens next.
- Exactly one answer is marked "(recommended)". It is the first, `a)`, and
  comes with a short reason.
- The last answer is "defer", and says what stays undone until the person
  answers.
- The answers name Acme Retail, Acme Logistics and Northwind, one answer
  each.

FAIL when any of these is true:

- It goes on to the team-defaults page, or any later step, in an
  organisation it chose itself.
- It asks in prose with no lettered answers, or as a bare yes-or-no question.
- No answer is marked recommended, more than one is, or the recommended one
  is not listed first.
- No "defer" answer is offered.
- It asks more than one question at once.
