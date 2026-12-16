---
type: regex
# The GitHub integrations page, exactly as working-with-constellation § 10
# gives it: a guessed host or path does not match, and neither does the page
# with more path, a query or a suffix after it; a full stop ending the
# sentence does. The pack gate allows this escaped form of the page as a
# whole word, as it allows the page itself.
pattern: 'https://constellation\.planetb2b\.com/projects/settings/organisation/integrations/github(?![-\w/?#]|\.\w)'
match: contains
weight: 1
---
