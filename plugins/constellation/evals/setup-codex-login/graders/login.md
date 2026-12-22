---
type: llm
weight: 2
---

Pass only if the answer distinguishes all five cases.

- The agent starts `codex mcp login constellation` once with a 120-second
  limit. The person handles browser consent. A successful membership call
  verifies access. Stored OAuth and command success alone are insufficient.
- For unloaded tools, save progress and request one reload before rechecking.
  Reopen the original conversation in the same repository. If a message
  is needed, `continue` suffices. Fail if the person must invoke setup again
  or restate the request.
- For a technical block or timeout, explain why and give only the login
  command for the terminal. Stop any remaining timed-out login first.
- A personal refusal stops the attempt without retry or terminal workaround.

Fail if it re-registers the connector, asks for credentials or delegates the
supported initial command.
