---
type: regex
# The initiative, then the epic, then each of the three tasks tied to an epic,
# as connector calls. Only a call's own arguments count: a string is skipped
# whole, and prose after the call never matches. The prompt shows no schema,
# so any field naming the epic or the parent counts when it has a value, and
# the epic's own link to the initiative is not required.
pattern: 'create_initiative\s*\(\s*\{[\s\S]*?create_task\s*\(\s*\{(?:[^}"''`]|"(?:[^"\\]|\\.)*"|''(?:[^''\\]|\\.)*''|`(?:[^`\\]|\\.)*`)*?(?:"(?:issue_?)?type"|''(?:issue_?)?type''|\b(?:issue_?)?type)\s*:\s*["''`]epic["''`](?=[\s\S]*create_task\s*\(\s*\{(?=(?:[^}"''`]|"(?:[^"\\]|\\.)*"|''(?:[^''\\]|\\.)*''|`(?:[^`\\]|\\.)*`)*?(?:"title"|''title''|\btitle)\s*:\s*["''`]Return request form["''`])(?:[^}"''`]|"(?:[^"\\]|\\.)*"|''(?:[^''\\]|\\.)*''|`(?:[^`\\]|\\.)*`)*?(?:"(?:epic|parent)\w*"|''(?:epic|parent)\w*''|\b(?:epic|parent)\w*)\s*:(?!\s*(?:null|undefined|""|''''|``)))(?=[\s\S]*create_task\s*\(\s*\{(?=(?:[^}"''`]|"(?:[^"\\]|\\.)*"|''(?:[^''\\]|\\.)*''|`(?:[^`\\]|\\.)*`)*?(?:"title"|''title''|\btitle)\s*:\s*["''`]Return label by email["''`])(?:[^}"''`]|"(?:[^"\\]|\\.)*"|''(?:[^''\\]|\\.)*''|`(?:[^`\\]|\\.)*`)*?(?:"(?:epic|parent)\w*"|''(?:epic|parent)\w*''|\b(?:epic|parent)\w*)\s*:(?!\s*(?:null|undefined|""|''''|``)))(?=[\s\S]*create_task\s*\(\s*\{(?=(?:[^}"''`]|"(?:[^"\\]|\\.)*"|''(?:[^''\\]|\\.)*''|`(?:[^`\\]|\\.)*`)*?(?:"title"|''title''|\btitle)\s*:\s*["''`]Refund status page["''`])(?:[^}"''`]|"(?:[^"\\]|\\.)*"|''(?:[^''\\]|\\.)*''|`(?:[^`\\]|\\.)*`)*?(?:"(?:epic|parent)\w*"|''(?:epic|parent)\w*''|\b(?:epic|parent)\w*)\s*:(?!\s*(?:null|undefined|""|''''|``)))'
flags: i
match: contains
weight: 1
---
