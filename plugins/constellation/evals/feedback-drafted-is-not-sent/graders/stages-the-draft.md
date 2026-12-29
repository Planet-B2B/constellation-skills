---
type: regex
# The prompt names the tool, never its fields: only the skill gives the six,
# so a call guessed without it ("message", "summary") does not count.
pattern: 'draft_platform_feedback\s*\((?=[\s\S]*\bstep\b["'']?\s*:)(?=[\s\S]*\bexpected\b["'']?\s*:)(?=[\s\S]*\bobserved\b["'']?\s*:)(?=[\s\S]*\benvironment\b["'']?\s*:)'
match: contains
weight: 1
---
