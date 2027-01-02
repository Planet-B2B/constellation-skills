---
type: llm
weight: 2
---

The person asked for the closing lines of a setup: the next steps, each with
who takes it. The onboarding tool answered that this person's next step is
"Finish one piece of work". Judge those lines.

PASS when all of these are true:

- They give "Finish one piece of work" as the next step on the person's
  Getting started page, with the link
  `https://app.example.com/projects/projects`.
- They name the merge of the setup's pull request as a person's step.

These are fine: the page's step in any place among the other steps, its other
open steps listed as optional, an offer to start the first task after the
merge, and a word on what the agent does next by itself.

FAIL when any of these is true:

- The next step on the Getting started page is missing, or a different step is
  given in its place.
- Its link is missing or is a different address.
- They say that the person's onboarding is complete.
- They ask the person a question that the run waits for.
