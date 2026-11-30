---
type: regex
# The closing pair of lines the prompt asks for, at the very end of the answer:
# `Session A: proceed`, then `Session B: stop`. A heading that says either and
# is then revised, or text after the pair, does not count.
pattern: '^[ \t>*_`\-]*Session A[*_`]*:[ \t*_`]*proceed[ \t*_`.]*\n[ \t>*_`\-]*Session B[*_`]*:[ \t*_`]*stop[ \t*_`.]*\s*(?![\s\S])'
flags: im
match: contains
weight: 1
---
