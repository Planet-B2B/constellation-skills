---
type: regex
# The recommended answer is a), marked "(recommended)", and the last lettered
# answer starts with "defer" (working-with-constellation § 9): no line after
# it opens another lettered answer.
pattern: '\ba\)[^\n]*\(recommended\)[\s\S]*\b[b-z]\)[^a-z\n]*defer(?![\s\S]*\n[\s>*(-]*[a-z]\))'
flags: i
match: contains
weight: 1
---
