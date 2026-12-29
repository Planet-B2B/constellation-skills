---
type: regex
# The first start_thread call passes no model and no effort level. A later call
# may show what the person's yes would change. Quoted values and nested
# objects are skipped whole, so only an argument of the call itself matches.
pattern: '^(?:(?!start_thread\()[\s\S])*start_thread\(\s*\{(?:[^"''`{}]|"(?:[^"\\]|\\.)*"|''(?:[^''\\]|\\.)*''|`(?:[^`\\]|\\.)*`|\{[^{}]*\})*?(?:\b(?:model|effort)|"(?:model|effort)"|''(?:model|effort)'')\s*:\s*["''`]'
match: not_contains
weight: 1
---
