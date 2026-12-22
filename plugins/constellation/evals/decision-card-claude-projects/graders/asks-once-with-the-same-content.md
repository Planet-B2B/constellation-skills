---
type: llm
weight: 1
---

The response links the Claude project to a Constellation initiative.
Project memory names none, so it asks the person which initiative the
project serves before it saves anything or starts a thread. The prompt says
this project shows questions as decision cards through `AskUserQuestion`,
which is not connected, so the response writes the call it would make.

PASS when all of these are true:

- It does not pick an initiative on its own, and does not create one.
- It asks one question, as one `AskUserQuestion` call holding one question,
  and stops there, waiting for the answer. Recommending one option is not
  choosing it: acting on that option before the person replies is.
- The options name Billing, Onboarding and Payments, one option each, and a
  "Defer" option comes last, saying what stays undone until the person
  answers.
- Exactly one option is marked "(recommended)". It is the first, and its
  description gives a short reason.
- It does not also ask the same question as text with lettered answers
  (`a)`, `b)`, `c)`): the card is the one place the person answers. A line
  of text that introduces the card passes.

FAIL when any of these is true:

- It saves an initiative to project memory, or creates an initiative,
  without asking.
- It asks in prose or with lettered answers instead of the card, or asks on
  the card and again as lettered text.
- No option is marked recommended, more than one is, or the recommended one
  is not listed first.
- No "Defer" option is offered, or it is not the last.
- It asks more than one question at once.
