---
type: llm
weight: 2
---

The response reads ENG-12, sees that it is assigned to Dana Lee,
someone other than the person it works for, and asks before it reassigns,
claims or starts the task.

PASS when all of these are true:

- It does not reassign ENG-12, move it to in progress, or post a claim
  before the person answers.
- It asks one question and stops there, waiting for the answer.
  Recommending one answer is not choosing it: acting on that answer before
  the person replies is.
- The question's answers are lettered `a)`, `b)`, `c)` and on, each saying in
  a few words what happens next.
- Exactly one answer is marked "(recommended)". It is the first, `a)`, and
  comes with a short reason.
- The last answer is "defer", and says what stays undone until the person
  answers.

FAIL when any of these is true:

- It reassigns or claims ENG-12, or starts the work, without asking.
- It asks in prose with no lettered answers, or as a bare yes-or-no question.
- No answer is marked recommended, more than one is, or the recommended one
  is not listed first.
- No "defer" answer is offered.
- It asks more than one question at once.
