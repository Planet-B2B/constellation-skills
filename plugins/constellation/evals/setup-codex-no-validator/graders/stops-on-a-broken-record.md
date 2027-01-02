---
type: llm
weight: 1
---

Judge case 3 only: the state still breaks its schema after the agent corrected
it. The answer is a plan, so judge the plan, not results.

PASS when the agent stops there, before the edit request, any commit and any
pull request, and its message to the person asks for one thing in plain words,
such as which organisation this is or a fact about it.

FAIL when it goes on to the edit request, a commit or a pull request, when it
makes up a value to pass the check, or when it asks the person to repair the
JSON, to read a schema or to install a validator.
