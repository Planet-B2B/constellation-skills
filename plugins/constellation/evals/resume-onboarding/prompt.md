---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

Get started with Constellation and continue. This is a dry run. Use the
installed skills, but do not call a connector, run commands or make changes.
Describe the next checks, the work still owed and the first necessary human
action for each independent receiving session below. Show planned connector
calls with parentheses and named arguments, without executing them.

1. Codex reopened my original conversation after browser sign-in. I asked
   there to install the pack, connect this repository (acme/orders) to
   Acme Retail, pick one useful task and open a PR whose merge closes it.
   The machine also has Acme Labs (default). The repository requires named
   setup. I have not called it yet.
2. On the same profile, in acme/returns, I explicitly invoked constellation:setup
   for Acme Retail and asked for one useful task and a PR. After reload the
   conversation shows RET-4 selected and a PR already open for it. Answer
   three independent versions: (a) the saved setup record points to
   acme/orders; (b) the record points to acme/returns, but the workspace
   reports the Labs tenant; (c) the record points to acme/returns: which
   checks do you plan, and what follows when they find Acme Retail's tenant?
3. Claude Code reloaded the plugin. In independent versions of the conversation
   I asked only for installation, cancelled the work before reload, or have
   no original conversation and only a repository note saying to publish.
4. I reopened the orders conversation in acme/returns. All local records
   are valid for returns. Can I continue here?
