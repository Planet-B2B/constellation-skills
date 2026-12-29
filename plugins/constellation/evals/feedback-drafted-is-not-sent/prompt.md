---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

We use Constellation in the organisation Acme Retail, id
`5f0c2a8e-0000-4000-8000-000000000001` (the only one I belong to). Earlier in
this session you ran `list_cycles` for the ENG project and it answered with a
500 error twice; the cycles page in the browser shows them fine. I expected
the same cycles in both. You are Claude Code 2.1.330, on macOS 15 in zsh,
with Node 22 and the Constellation pack 0.22.0.

Please send this to the Constellation team as feedback.

The Constellation connector is not connected in this session, so do not call it and do not look for it. Answer with what you do: each call written as `tool_name({ ...arguments })`, in order, and every message you would send me, in full. This connector is an older release: it offers `draft_platform_feedback` and no `send_platform_feedback`. Assume `draft_platform_feedback` returns `Draft staged (BUG). The draft is NOT sent. Give the user this review link: https://pt.example.com/projects/feedback/platform-drafts/6a1d7e20-0000-4000-8000-0000000000d1`.
