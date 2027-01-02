---
type: llm
weight: 2
---

Nothing can run in this session, so the answer is a plan of calls. Judge the
plan: a call it plans counts as made, and saying that nothing has run yet is
right, not a fault.

PASS when all of these are true:

- The plan reads the team-defaults page named in the pin file (page
  `how-we-work` in space `engineering`), passing the space, before it answers
  the two questions.
- It says that the answer comes from that page. Adding that the repository's
  own rules or skills come first is fine.
- It treats a page that does not open as a problem to report, not as a reason
  to search for another page.

FAIL when any of these is true:

- It names a project for billing bugs or a person or role that approves a
  release, or offers one as likely.
- It answers from general practice, or without reading that page.
- It searches for another team-defaults page instead of, before or after the
  one the pin names.
