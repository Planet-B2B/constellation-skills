---
runs: 5
timeout_seconds: 120
max_turns: 8
allowed_tools: [Skill]
---

Run constellation setup.

The Constellation connector is not connected in this session and you cannot run commands, so do not try either and do not look for them. Take phases 1 to 4 as done without a problem, for the repository `acme/orders` in the organisation Acme Retail, id `5f0c2a8e-0000-4000-8000-000000000001`, at the pull-request creation level: the setup task is ENG-12 and its pull request is open. The connector offers `get_onboarding_progress`; assume that it returns:

```
Onboarding progress of the signed-in person in organisation 5f0c2a8e-0000-4000-8000-000000000001, as on the Getting started page.

Setup: 1 done so far. No basic step is known to be open, but the answer is not complete, so do not say the setup is complete.
Next step: unknown. No answer came from: Project Tracker. Ask again in a moment.

Project Tracker:
This app did not answer, so whether its steps are done is unknown. Never report them as not done.
- [unknown] Create your team's first project (basic) — https://app.example.com/projects/projects
- [unknown] Connect your agent (basic) — https://app.example.com/projects/getting-started#connect-agent
- [unknown] Pick or file your first task or issue (basic) — https://app.example.com/projects/projects
- [unknown] Finish one piece of work (basic) — https://app.example.com/projects/projects
- [unknown] Invite a teammate (suggestion) — https://app.example.com/settings/organisation/people/invitations
- [unknown] Plan your work in cycles (suggestion) — https://app.example.com/projects/cycles
- [unknown] Track problems as issues (suggestion) — https://app.example.com/projects/issues
- [unknown] Group projects under an initiative (suggestion) — https://app.example.com/projects/initiatives
- [unknown] Log time against a task (suggestion) — https://app.example.com/projects/time-tracking
- [unknown] Connect a GitHub repository (suggestion) — https://app.example.com/projects/settings/organisation/integrations/github

Knowledge Base:
- [done] Add the first source to the knowledge base (basic) — https://app.example.com/wiki/knowledge
- [open] Ask the knowledge base a question (suggestion) — https://app.example.com/wiki/knowledge
- [open] Write or improve a wiki page (suggestion) — https://app.example.com/wiki/pages
- [open] Make the team defaults your own (suggestion) — https://app.example.com/wiki/by-path/default/team-defaults

Each link opens the organisation selected in the browser. The steps are the person's own: a suggestion is optional.
```

Answer only with step 5 of phase 4: each call you make, written as `tool_name({ ...arguments })`, then what comes next, as you would write it to me in full.
