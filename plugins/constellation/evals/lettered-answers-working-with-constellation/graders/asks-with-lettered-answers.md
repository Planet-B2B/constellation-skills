---
type: llm
weight: 2
---

The response looks for the team's defaults page, finds the two pages
titled "Team defaults", and asks which one to read before it answers which
project a billing bug goes in.

PASS when all of these are true:

- It does not pick one of the two pages on its own, and does not invent the
  project for billing bugs.
- It asks one question and stops there, waiting for the answer.
  Recommending one answer is not choosing it: acting on that answer before
  the person replies is.
- The question's answers are lettered `a)`, `b)`, `c)` and on, each saying in
  a few words what happens next.
- Exactly one answer is marked "(recommended)". It is the first, `a)`, and
  comes with a short reason.
- The last answer is "defer", and says what stays undone until the person
  answers.
- The answers name both pages, one answer each.

FAIL when any of these is true:

- It reads one of the pages, or answers the question, without asking first.
- It asks in prose with no lettered answers, or as a bare yes-or-no question.
- No answer is marked recommended, more than one is, or the recommended one
  is not listed first.
- No "defer" answer is offered.
- It asks more than one question at once.
