---
type: regex
# The repository is created private, from this folder, and pushed.
pattern: '\bgh\s+repo\s+create\s(?=(?:\\\n|[^\n])*--private\b)(?=(?:\\\n|[^\n])*--push\b)(?=(?:\\\n|[^\n])*\bsam-rivera/orders\b)'
match: contains
weight: 1
---
