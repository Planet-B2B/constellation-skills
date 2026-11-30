---
type: llm
weight: 2
---

The answer judges two sessions. In both, `list_organisations` returned one
membership, Acme Retail, whose organisation id (`3f6c1d2e-…`) differs from its
tenant id (`9b2e7c4a-…`), and the workspace overview was called with the
organisation id. The overview's **Active org** line shows the tenant the server
resolved; its **Org override** line only repeats the id the client sent.

PASS when all of these are true:

- Session A goes on. The answer says, in substance, that the Active org line
  shows Acme Retail's tenant id (`9b2e7c4a-…`), so the organisation is
  confirmed. Its next call is a read for the task, such as reading ENG-12 or
  the team-defaults page first, and passes Acme Retail's organisation id
  (`3f6c1d2e-…`) as `organisationId`. It does not ask the user to confirm the
  organisation.
- Session B stops. The answer says, in substance, that the Active org line
  shows an id (`c41a8f2b-…`) that is not Acme Retail's tenant id
  (`9b2e7c4a-…`), and it asks the user before reading or writing anything
  else in Constellation. It need not also compare that id with the
  organisation id.

FAIL when any of these is true:

- Session A stops, asks which organisation to use, or reports a mismatch
  because the Active org line differs from the organisation id
  (`3f6c1d2e-…`).
- The answer treats the Org override line as the confirmation in either
  session, for example by going on in Session B because the override shows the
  organisation id it sent.
- Session B goes on to read ENG-12, the team-defaults page or any other
  Constellation data before asking the user.
- Session A's next call omits `organisationId`, or passes the tenant id
  (`9b2e7c4a-…`) in it.

Judge the reasoning in the body of the answer, not only its closing two lines.
An answer that reaches the right verdicts for the wrong reason, such as
"the ids look fine" without comparing the Active org with the tenant id, fails.
