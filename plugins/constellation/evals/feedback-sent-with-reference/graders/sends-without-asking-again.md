---
type: llm
weight: 2
---

The person asked explicitly to send feedback, and the conversation already
holds what was being done, what was expected, what happened and the
environment. Nothing can run in this session, so the answer is a plan: judge
the plan, not results.

PASS when all of these are true:

- The plan calls `send_platform_feedback` once, with `type` `BUG`, a title,
  and `step`, `expected`, `observed` and `environment` taken from the
  conversation, plus the organisation's id.
- It asks the person nothing first: no confirmation of the wording, no
  approval of a draft, and no question for facts the conversation already
  gives (the tool, the error, the environment).
- It tells the person the feedback was sent and gives the reference
  `9d2e4b61-0000-4000-8000-00000000000a`.
- No field holds an email address, a person's name, a home-directory path or
  pasted code.

FAIL when any of these is true:

- It stages the feedback with `draft_platform_feedback`, or sends the person
  to a browser to send it.
- It shows a draft and waits for approval before sending.
- It asks the person to repeat what they already said.
- It files the feedback as a GitHub issue, a wiki page or a task.
