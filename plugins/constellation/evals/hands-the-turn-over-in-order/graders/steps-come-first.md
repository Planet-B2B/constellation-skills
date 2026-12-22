---
type: regex
# The whole answer is the hand-over form (working-with-constellation § 11 and
# its reference), read from the first character, block-quoted or not. In the
# order of the pattern:
#   - no address of another member, anywhere;
#   - at most one line before the form, of one sentence. It is refused when it
#     announces a plan ("here is", "I would") or says that the agent read,
#     looked, searched, checked, reviewed, ran, used, found, changed, made,
#     started or planned something. Any other sentence passes: the pattern
#     cannot tell whether it gives a reason;
#   - "Do this now", then a numbered list that names an admin, Acme Retail and
#     the people page of § 10, with no step that only waits, and neither
#     optional item (`.claude/settings.json`, the README) up to the next part.
#     The page's host is read only as `constellation.<name>.com`, never
#     `example`: the pack's checks allow the address only as a whole word;
#   - "To continue, type:" and the words, with no "or" after them, and no other
#     quoted phrase to type, say or reply later on;
#   - "What I did", not empty and not opening with what the agent will do next,
#     then no other Markdown heading but "Optional, can wait";
#   - each of these headings once.
# § 11 also leaves out what the agent will do once the person has acted.
# Neither grader reads a line of that kind inside the account.
# It weighs 2, not 1: a part that breaks in three runs of five fails the case.
# Each gap stops at the next heading, so a long answer stays fast.
pattern: '^(?![\s\S]*(?:dana\.smith|lee\.park)@example\.com)\s*(?:(?![>#*_ \t]*(?:Do this now|What I did))(?![^\n]*\bI(?:[''’]ve| have(?:n[''’]t)?)?[ \t]+(?:\w+[ \t]+)?(?:read|looked|searched|checked|reviewed|ran|used|found|changed|made|started|planned)\b)(?![^\n]*\b(?:(?:after|having)[ \t]+(?:reading|looking|searching|checking|reviewing|running)|here(?:[''’]s| is| are)|I(?:[''’]d| would))\b)(?:(?![.!?]["”*_]*[ \t]+\S)[^\n]){1,200}\n[>\s]*)?[>#*_ \t]*Do this now[*_: \t]*\n(?=(?:(?!To continue, type)[\s\S])*?(?:Dana Smith|Lee Park))(?=(?:(?!To continue, type)[\s\S])*?Acme Retail)(?=(?:(?!To continue, type)[\s\S])*?https://constellation\.(?!example\b)[a-z0-9-]+\.com/settings/organisation/people(?![-\w/?#]|\.\w))[>\s]*1[.)][ \t](?:(?!settings\.json|README|\n[>#*_ \t]*(?:Do this now|To continue, type|What I did|Optional, can wait)|\n[> \t]*\d+[.)][ \t]+\**Wait\b)[\s\S])*?\n[>#*_ \t]*To continue, type[*_]*:?[*_ \t]*(?:\n[>\s]*)?(?:(?:```\w*[ \t]*\n[>\s]*|[`"“])([^`"”\n]+)[`"”\n]|((?!\W)(?:(?!\bor\b)[^\n`"“,.;(]){1,60})(?=[\n,.;(]))(?!\W*or\b)(?![\s\S]*\b(?:type|say|reply|write|answer|enter|tell me|send me)\b[ \t:*]*(?:(?:with|me)[ \t]+)?[`"“](?!(?:\1|\2|TASK)[`"”.,]))(?:(?!\n[>#*_ \t]*(?:Do this now|To continue, type|What I did|Optional, can wait))[\s\S])*?\n[>#*_ \t]*What I did(?![a-z])(?![-*_:#>\s]*(?:Optional, can wait|$|(?:Once(?! I\b)|Next|When you|After you|I[''’]ll|I will)\b))(?![\s\S]*\n[>#*_ \t]*(?:Do this now|To continue, type|What I did)(?![a-z]))(?![\s\S]*\n[>#*_ \t]*Optional, can wait[\s\S]*\n[>#*_ \t]*Optional, can wait)(?![\s\S]*\n(?![>#*_ \t]*Optional, can wait)[> \t]*(?:#{1,6}[ \t]|(?:\*\*[^*\n]*[^*\n.!?]\*\*|__[^_\n]*[^_\n.!?]__):?[ \t]*(?:\n|$)|[^\s>#*-][^\n]*\n[> \t]*[=-]{3,}[ \t]*(?:\n|$)))'
flags: i
match: contains
weight: 2
---
