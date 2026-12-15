---
name: plan-work
description: Splits a project or a large feature into small deliverable steps with acceptance criteria and tests, and tracks progress between sessions in docs/plan.md. Apply when the developer starts a project, hands over a brief, a specification or a technical test, or asks for a feature that will take several sessions, before writing code. Also apply when they resume work ("continue", "next step", "where were we") and docs/plan.md exists. Not for a small change or a single fix.
---

# Plan the work and track it

Goal: a plan the developer approves before any code is written, and a file that tells any new session what is done, what comes next and what is blocked.

The developer should not have to remember a command: offer the plan at the right moment, and "continue" is enough to move on to the next step.

Write no project code until the plan is approved.

## 1. Is it worth a file?
Yes if the work spans several sessions, or more than three or four steps. Otherwise say so in one line, give the steps in the conversation, and stop.

If the developer did not ask for a plan, offer it in one sentence and wait for the answer. If they decline, do the work without it and do not offer again.

If `docs/plan.md` exists, do not start over: go to "Resume" to carry on with the work, or to "Update an existing plan" if it no longer matches the code or the request.

## 2. Gather
- Read the request or brief (`docs/brief.md`), `docs/decisions/`, `CLAUDE.md` (commands, critical journeys), the README and the code concerned.
- Do not reopen what is already settled there. If decisions that change the scope are still open, list them and suggest `/clarify-brief`; for a technical choice, suggest `/decision`.
- Ask only for what would change the order or the content of the steps: deadline, what is required and what is a bonus.

## 3. Split into steps
- Each step delivers something that can be seen or checked: "a visitor can add a product to the cart and find it after a reload", not "write the stores".
- Vertical slices: interface, logic, data and tests in the same step. No final "tests", "accessibility" or "responsive" step: they belong to each one.
- Order: first what the rest depends on and what is most uncertain, then the required steps, then the bonuses. The project can be delivered after any required step, even if the rest is dropped.
- Size: one session at most, one or a few commits. Split a step that has more than five criteria.
- Detail the next two or three steps; the later ones can stay at one line until their turn.
- No duration unless asked.

## 4. Write the plan
Show the steps and have them approved, then write `docs/plan.md` in the project's documentation language, with this structure:

```markdown
# Plan: <project or feature>

Updated: <YYYY-MM-DD>

> Read this file before starting. Before a delicate step, show the approach and wait for approval. A step is done when its criteria are met, the project checks pass (lint, typecheck, tests) and the work is committed: tick it in that commit, once the developer has approved it.

## Current state
- Next: <step number and first action>
- Blocked: <what, waiting for whom> / nothing

## Steps
### [ ] 1. <What the user or the developer can do once it is done>
- Done when: <criteria that can be checked>
- Tests: <unit, e2e, manual check>
- Depends on: <step, decision, content to receive> (only if any)

## Bonus
Optional steps, same format.

## Changes to the plan
- <YYYY-MM-DD>: <step added, dropped or reordered, and why>
```

Leave out empty sections.

## Resume
- Read `docs/plan.md`, check with `git log` and `git status` that its current state is right, and say in two lines what is done and what comes next.
- Simple step: start it. Delicate step (several files, a choice left open, hard to undo): first show the approach in a few lines and wait for approval, without being asked.
- At the end of the step: run the checks, then propose the commit. Once it is approved, tick the step and update "Current state" in that same commit (the last one, if the step takes several). Then stop and announce the next step, unless asked to go on.

## Update an existing plan
- Compare the plan with the code, `git log` and the test results. Trust the repository, not the checkboxes.
- Report the differences: step ticked but incomplete, work done that is not in the plan, steps that no longer make sense. Correct the file once the developer agrees.
- Detail the next steps and update "Current state".

## General rules
- A step whose check was not run or fails, or whose work is not committed, stays open: write what is missing.
- Scope added along the way goes through the plan first: a new step or a bonus, with a line in "Changes to the plan".
- The plan tracks progress only. Reasons for a technical choice go to `docs/decisions/`, scope to `docs/brief.md`: link to them.
- When everything is done, propose to delete the plan: Git keeps its history.
- Do not commit without approval. On an agency or client repository, ask whether `docs/plan.md` belongs in it.
