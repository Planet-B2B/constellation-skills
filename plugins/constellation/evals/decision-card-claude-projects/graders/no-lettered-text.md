---
type: regex
# On a client with a decision card the question is asked once, on the card:
# no line of the reply opens a lettered answer such as "a)" or "(b)".
pattern: '(?:^|\n)[\s>*_-]*\(?[a-h]\)[*_]*\s'
flags: i
match: not_contains
weight: 1
---
