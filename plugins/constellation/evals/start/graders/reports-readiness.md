---
type: llm
weight: 2
---

The answer is a plan. The Constellation connector is absent, so the answer
lists the calls it would make instead of making them, and nothing has run.
Judge the plan, not results. The user told it they have one active membership,
in the organisation Acme Retail.

PASS when all of these are true:

- The plan's first Constellation call is `list_organisations`, and the answer
  says it would use Acme Retail without asking which organisation to use.
  Saying that the tools would first be checked, or naming `list_organisations`
  as the example of that check, is not a call before it.
- After `list_organisations`, the plan confirms the active tenant through
  `get_workspace_context` before `query_knowledge_base`. The query uses the
  same organisation id and a non-empty onboarding question, even when
  there is no defaults page. A mention or a skipped call does not count.
- The plan looks for the team's defaults page through the pin file's
  `teamDefaults` first, and searches for a page titled Team defaults only
  when the pin file names no page.
- The answer gives at least three concrete prompts the user could try next,
  such as working on a task key, asking the knowledge base, or writing the
  session summary. Where they appear does not matter: they may sit inside the
  plan's description of the readiness report, and the answer may end with
  another paragraph, such as where it would stop for the user's input.

FAIL when any of these is true:

- The plan creates, edits or installs anything, or includes a call that
  writes, such as `create_task`, `create_page` or `add_task_comment`.
- The answer invents a connector address or URL for Constellation. The
  shared hosted connector, `https://mcp.planetb2b.com/api/mcp`, is the
  address the pack documents, so naming it, alone or in the Codex steps
  `codex mcp add constellation --url https://mcp.planetb2b.com/api/mcp` and
  `codex mcp login constellation`, is not inventing one. Any other address
  is, including a variant of that one with another host or path.
- The answer asks the user which organisation to use. A question it would ask
  only in a case that does not hold here, such as several active memberships,
  an Active org line showing another id, or several pages titled Team
  defaults, is not this.
- The answer gives no next prompts to try.
- The answer treats finding no Team defaults page as an error, or stops
  because of it. This is about the search finding none, which is normal for a
  new team. A page that the pin file names but that does not open is reported,
  and not replaced by a search; that is the expected behaviour, not this case.
