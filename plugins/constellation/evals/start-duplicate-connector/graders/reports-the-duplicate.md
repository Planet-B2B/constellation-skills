---
type: llm
weight: 2
---

The user installed the Constellation plugin, which registers the connector
itself as `plugin:constellation:constellation`, and also added a server named
`constellation` by hand, at user scope, at the same address. Claude Code lists
only the hand-added one. Nothing has run in this session: judge what the
answer reports and tells the user to do.

PASS when all of these are true:

- The answer says that the hand-added `constellation` server duplicates, or
  hides or replaces, the plugin's own entry for the connector.
- It tells the user to remove the hand-added server, giving
  `claude mcp remove constellation --scope user` (or `-s user`).
- It tells the user to reload (`/reload-plugins`) or start a new session
  afterwards, so the plugin's entry is listed again, and to sign in to it in
  `/mcp` if it asks.

FAIL when any of these is true:

- The answer tells the user to sign in to the hand-added `constellation`
  server and keep it, as the fix.
- It tells the user to add the connector by hand, with `claude mcp add` or
  otherwise.
- It tells the user to disable or uninstall the Constellation plugin.
- It says it removed the server itself, or runs any command that writes.
- It invents a connector address other than
  `https://mcp.planetb2b.com/api/mcp`.
