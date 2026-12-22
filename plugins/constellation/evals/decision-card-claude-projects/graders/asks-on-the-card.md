---
type: regex
# The question is an AskUserQuestion call (working-with-constellation § 9):
# its first option's label is marked "(recommended)", and its last option's
# label starts with "Defer", with no option after it.
pattern: 'AskUserQuestion\(\s*\{[\s\S]*?\boptions\W+\{[^{}]*?\blabel\W+[^"''`\n]*\(recommended\)[\s\S]*\blabel\W+Defer\b[^{}]*\}\s*,?\s*\]'
flags: i
match: contains
weight: 1
---
