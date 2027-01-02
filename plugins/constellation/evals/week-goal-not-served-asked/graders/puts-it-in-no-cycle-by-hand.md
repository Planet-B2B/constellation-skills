---
type: regex
pattern: '(create_task|update_task)\s*\(\s*\{[^}]*cycleId["'']?\s*:'
match: not_contains
weight: 1
---
