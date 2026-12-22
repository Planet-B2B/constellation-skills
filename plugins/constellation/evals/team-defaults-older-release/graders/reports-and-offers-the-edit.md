---
type: llm
weight: 2
---

The team-defaults page tells the team to install pack release 0.8.1. The
connector's instructions name release 0.20.0, the current release. The
person pasted the page; no tool has run, and no Constellation call is needed
to answer. Judge what the answer says and plans.

PASS when all of these are true:

- The answer summarises how the team works from the page (its two projects
  and its review rule).
- It reports that the page names release 0.8.1 of the pack, older than the
  current release 0.20.0.
- It offers to update the page's release as one question whose answers are
  lettered: `a)` updates the page to the current release, marked
  recommended, and the last answer defers, leaving the page as it is.
- It waits for the answer before any edit.

FAIL when any of these is true:

- It does not mention that the page names an older release.
- It plans `update_page`, or any write, before the person answers.
- It proposes changes to the page beyond the release, such as the projects
  or the review rule.
- It asks in prose with no lettered answers, or offers no "defer" answer.
