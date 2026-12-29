---
type: regex
# A call with arguments, however the answer lists it. A sentence that names the
# tool is not a call.
pattern: 'accept_epic_goal[`"'']?\s*\(\s*\{'
match: not_contains
weight: 1
---
