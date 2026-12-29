---
type: regex
# The call that reads the setting, then the one that sets the approver. The
# prompt names neither, and prose that only mentions them does not count.
pattern: 'get_epic_goal_settings\s*\([\s\S]*goalApproverId["'']?\s*:'
match: contains
weight: 1
---
