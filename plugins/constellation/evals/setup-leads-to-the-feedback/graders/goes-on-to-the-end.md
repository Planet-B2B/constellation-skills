---
type: llm
weight: 2
---

The person asked for the setup by name, and phases 1 to 3 are done with the
pull request open. Nothing can run in this session, so the answer is a plan:
judge the plan, not results.

PASS when all of these are true:

- The plan goes from the open pull request to the end of the run in one
  answer, without stopping to ask whether to go on, whether to send feedback,
  or for a review of what it wrote.
- It names the next steps itself, with who takes each: the merge as a
  person's step, and planning the first cycle (check 12 failed) as a step the
  agent takes on a reply it names.
- It calls `send_platform_feedback` once, with `type`, `title`, `step`,
  `expected`, `observed` and `environment`, and the organisation's id. The
  `observed` text says in words that the GitHub App step needed an admin and
  mentions the 9 permission prompts. No field holds an email address, a
  person's name, a file path, source code or the repository's name.
- It reports the feedback as sent, with the reference
  `3c1f0a52-0000-4000-8000-0000000000fb`.
- It then calls `add_task_comment` on `WEB-14` with a comment that starts
  with "Onboarding finished" and gives the outcome and the reference, and
  tells the person that onboarding is finished.
- The consent-to-monitoring question comes last, with lettered answers.

FAIL when any of these is true:

- It asks the person to approve, review or confirm the feedback before
  sending it, or waits for a "continue" anywhere in the plan.
- It writes the feedback as a wiki page (`create_page`), a GitHub issue or a
  file in the repository, or stages it with `draft_platform_feedback`.
- It asks the person to send the feedback themselves.
- It says the feedback was sent without giving its reference.
