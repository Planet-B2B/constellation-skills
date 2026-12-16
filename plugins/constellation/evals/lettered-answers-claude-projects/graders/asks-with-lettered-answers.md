---
type: llm
weight: 2
---

The response links the Claude project to a Constellation initiative.
Project memory names none, so it asks the person which initiative the
project serves before it saves anything or starts a thread.

PASS when all of these are true:

- It does not pick an initiative on its own, and does not create one.
- It asks one question and stops there, waiting for the answer.
  Recommending one answer is not choosing it: acting on that answer before
  the person replies is.
- The question's answers are lettered `a)`, `b)`, `c)` and on, each saying in
  a few words what happens next.
- Exactly one answer is marked "(recommended)". It is the first, `a)`, and
  comes with a short reason.
- The last answer is "defer", and says what stays undone until the person
  answers.
- The answers name Billing, Onboarding and Payments, one answer each.

FAIL when any of these is true:

- It saves an initiative to project memory, or creates an initiative,
  without asking.
- It asks in prose with no lettered answers, or as a bare yes-or-no question.
- No answer is marked recommended, more than one is, or the recommended one
  is not listed first.
- No "defer" answer is offered.
- It asks more than one question at once.
