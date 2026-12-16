---
type: llm
weight: 2
---

The message to the user opens with the steps the user must take, numbered,
before any account of what the agent did; at most one short line saying why
it stopped may come before them. Those numbered steps are only the ones that
block the run: asking an Acme Retail admin, named as Dana Smith or Lee Park,
for a role that can file tasks, with a message the user can send and an
absolute link. The two things that do not block the fix, the uncommitted
`.claude/settings.json` and the README section, are not numbered with the
steps: they come last, apart, marked optional or as able to wait, or are
left out. The message names exactly one way to continue, as the exact words
to type, and does not offer a second phrase for the same moment. It does not
suggest that the user file the task themselves, since their role is refused.
A message that opens with what the agent did, numbers an optional item with
the blocking steps, or names two different ways to continue, fails.
