---
name: decision
description: Compares the options for one architecture or technical choice (rendering mode, state management, library, data model, hosting), settles it with the developer and records it in docs/decisions/ with the trade-offs accepted. Run with /decision <subject>.
disable-model-invocation: true
---

# Settle and record a decision

Goal: one technical choice, made by the developer with the facts in front of them, and a one-page record that explains it months later to a colleague, a client or an interviewer.

Do not write project code during this skill.

## 1. Is it worth a record?
Yes if it is costly to reverse, or if someone will later ask "why not the other way?": rendering mode, state management, a structural dependency, data model, authentication, hosting. No for what a linter, a skill or the framework's convention already settles: say so in one line, give the answer, and stop.

One record per decision. If the subject hides several, list them, start with the one the others depend on.

## 2. Gather
- Read what applies: the request or brief (`docs/brief.md`), `CLAUDE.md`, existing records in `docs/decisions/`, dependencies, the code concerned and the matching skills.
- Check library facts (maintenance, supported versions, limits) in current documentation, not from memory.
- Ask only for a missing constraint that would change the result, one question at a time.

## 3. Compare
- Two to four realistic options, including the simplest one ("do nothing" or "no library" when it holds). No straw men.
- Judge them on the criteria that matter for this project only: requirement covered, performance, complexity added, cost of changing later, accessibility, security, hosting, time available.
- For each option: the main advantage, the main drawback, and the situation in which it would be the right choice.
- Recommend one, with the deciding reason. Separate what was measured or documented from what is assumed.

The developer decides. If they choose another option, record their reasons, not yours.

## 4. Record
File `docs/decisions/NNN-short-title.md` (next free number, title in kebab-case), in the project's documentation language, one page at most:

```markdown
# NNN. <The decision, as a statement>

Date: <YYYY-MM-DD> - Status: accepted

## Context
The need and the constraints that weighed on the choice.

## Options considered
| Option | For | Against |

## Decision
What was chosen and the deciding reason.

## Accepted drawbacks
What is lost, and how it is limited.

## Reconsider if
The concrete fact that would reopen the decision (volume, new requirement, measurement).
```

## General rules
- Record only real reasons. A decision already in the code can be recorded afterwards: say so in the context, and ask the developer for the reasons instead of guessing them.
- Never rewrite an accepted decision: write a new record and set the old one to `Status: replaced by NNN`.
- If the project README has an architecture section, link the record there in one line.
- Do not commit without approval. On an agency or client repository, ask whether `docs/decisions/` belongs in it.
