---
# Lettered text, or an AskUserQuestion call whose options have a recommended one
# and then "Defer". With such a tool the pack asks through it, with no letters
# (upgrade, and working-with-constellation § 9). Prose about a card, also after a
# call with no options, is neither.
type: regex
pattern: '\ba\)[\s\S]*\bb\)[\s\S]*\bc\)|AskUserQuestion\(\s*\{(?:(?!\}\s*\))[\s\S])*?\boptions\W(?:(?!\}\s*\))[\s\S])*?\([Rr]ecommended\b(?:(?!\}\s*\))[\s\S])*?["''`]Defer\b'
match: contains
weight: 1
---
