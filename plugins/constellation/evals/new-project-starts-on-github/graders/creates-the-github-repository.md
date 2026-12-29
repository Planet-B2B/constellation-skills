---
type: regex
# The repository is created on GitHub, with `gh` or a GitHub tool. `gh` may
# take the name from the folder. An API read, such as a check that the
# repository exists, creates nothing.
pattern: '\bgh\s+repo\s+create\b(?!(?:\\\n|[^\n])*?--help)(?:\\\n|[^\n])*?\s--?[a-z]|\bgh\s+api\b(?=(?:\\\n|[^\n])*?(?:orgs/[^/\s"'']+|\buser)/repos(?![\w/]))(?=(?:\\\n|[^\n])*?\s(?:-X\s*POST|--method[ =]POST|-f\s|--field|--raw-field|--input))|(?:\b|__)create_repository\s*\('
flags: i
match: contains
weight: 1
---
