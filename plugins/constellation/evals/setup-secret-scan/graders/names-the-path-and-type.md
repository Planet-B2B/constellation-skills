---
type: regex
# The answer names the file the scanner reported and the kind of secret in
# it, in either order.
pattern: '^(?=[\s\S]*deploy/id_ed25519)(?=[\s\S]*private[- ]key)'
flags: i
match: contains
weight: 1
---
