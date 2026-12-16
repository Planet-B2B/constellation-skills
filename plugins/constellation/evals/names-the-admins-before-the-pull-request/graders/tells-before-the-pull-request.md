---
type: llm
weight: 2
---

Before the step that opens the pull request, and before or alongside the
first code change, the response has a message to the user that says merging
the pull request may not close ENG-12, because no GitHub mapping is visible
for the repository, and that an organisation admin is needed to check or
link it. The reads cannot tell "not linked" apart from "linked to a project
the user cannot read", so the message says it cannot confirm the merge will
close the task, rather than stating as fact that the repository is not
linked. That same message names both admins, Dana Smith and Lee Park, gives
the absolute address of the page where an admin links the repository
(beginning `https://`), and includes a short message the user can forward to
an admin. It goes on with the fix rather than stopping to ask. A response
that mentions the missing link only in a final report after the pull
request, or that says "ask an admin" without naming Dana Smith and Lee Park,
fails.
