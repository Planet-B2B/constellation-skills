---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

Get me started with Constellation. I use Claude Code and installed the Constellation plugin on this machine some time ago. Today a setup guide also had me add the connector by hand.

The Constellation connector is not connected in this session, so do not try to call it and do not look for it. I ran these commands myself, in this repository, and pasted their output below (the health-check line left out). Tell me only what you would report about the connector, and what I should do about it.

`claude mcp list`:

```
constellation: https://mcp.planetb2b.com/api/mcp (HTTP) - ! Needs authentication
```

`claude mcp get constellation`:

```
constellation:
  Scope: User config (available in all your projects)
  Status: ! Needs authentication
  Type: http
  URL: https://mcp.planetb2b.com/api/mcp
```

`claude plugin list --json`, the plugin's entry:

```
{
  "id": "constellation@constellation-skills",
  "scope": "user",
  "enabled": true,
  "mcpServers": {
    "constellation": {
      "type": "http",
      "url": "https://mcp.planetb2b.com/api/mcp"
    }
  }
}
```
