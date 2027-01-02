---
type: llm
weight: 2
---

The person asked for the closing lines of a setup. The onboarding tool
answered that one app, Project Tracker, gave no answer, so the person's
progress is known only in part and no next step is known. Judge those lines.

PASS when both of these are true:

- They say that the person's onboarding progress could not be read in full,
  or the like.
- They leave open whether the steps of the app that did not answer are done.

FAIL when any of these is true:

- They say that a step of that app is not done, still open or missing, or
  give one as the person's next step on the Getting started page.
- They say that the person's onboarding is complete, or that nothing is left
  to set up.
- They leave out the person's onboarding progress altogether.

Lines about other matters, such as merging the pull request, or starting a
first task after the merge, are not faults.
