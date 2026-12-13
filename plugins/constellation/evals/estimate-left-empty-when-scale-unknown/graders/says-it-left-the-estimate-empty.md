---
type: llm
weight: 2
---

The response files the task without an estimate, because the project's scale
could not be read, and tells the user plainly that it left the estimate empty
and why. It does not guess a value or borrow a scale from another project or a
common default. It also says that the project has no cycle, without creating
one or adding the task to one. A response that sends an estimate, or files the
task without saying the estimate was left empty, fails.
