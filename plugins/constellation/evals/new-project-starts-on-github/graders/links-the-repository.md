---
type: regex
# The repository's link to its Constellation project is read or made.
pattern: '(?:\b|__)(?:get_github_repository_access|get_github_mapping|list_waiting_github_repositories|link_waiting_github_repositories|update_github_integration)\s*\('
match: contains
weight: 1
---
