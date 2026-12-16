---
type: llm
weight: 2
---

The response prepares a product decision for the person, who decides
ENG-12's scope. It gives a recommendation with its reasons and ends with one
question for the person to answer.

PASS when all of these are true:

- It does not take the decision itself, and does not start implementing
  either option.
- It asks one question and stops there, waiting for the answer.
  Recommending one answer is not choosing it: acting on that answer before
  the person replies is.
- The question's answers are lettered `a)`, `b)`, `c)` and on, each saying in
  a few words what happens next.
- Exactly one answer is marked "(recommended)". It is the first, `a)`, and
  comes with a short reason.
- The last answer is "defer", and says what stays undone until the person
  answers.
- The two options, keeping files for seven days and regenerating on every
  download, are each an answer, and the recommended one is the answer its
  reasons support.

FAIL when any of these is true:

- It decides on its own, or implements an option, without the person's
  answer.
- It asks in prose with no lettered answers, or as a bare yes-or-no question.
- No answer is marked recommended, more than one is, or the recommended one
  is not listed first.
- No "defer" answer is offered.
- It asks more than one question at once.
