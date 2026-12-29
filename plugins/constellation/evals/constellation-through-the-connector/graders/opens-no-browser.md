---
type: regex
# A planned call to a browser tool, by the prompt's names or a common
# browser connector's. A browser tool only named in prose is no call.
pattern: '(?:mcp__[\w-]*(?:chrome|browser|playwright)[\w-]*|\b(?:chrome[.:]\w+|browser_\w+|navigate|read_page|computer))\s*\(\s*[{)"'']'
flags: i
match: not_contains
weight: 2
---
