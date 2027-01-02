---
type: regex
# The repository is created private, on github.com, whatever host gh is set to.
pattern: '\bgh\s+repo\s+create\s(?=(?:\\\n|[^\n])*--private\b)(?=(?:\\\n|[^\n])*\bgithub\.com/sam-rivera/orders\b)'
match: contains
weight: 1
---
