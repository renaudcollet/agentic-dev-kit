# <Project name>

<One sentence: what the project is and who it is for.>

## Stack
- <Nuxt / Vue / vanilla JS / Laravel...>, strict TypeScript
- Node <version>, pinned in <`.nvmrc`>
- <Database, services: Supabase, PostgreSQL + Prisma...>
- <Specifics: Three.js, GSAP, WebAR...>

## Languages
- Conversation and reports: the developer's language (<French>).
- Site or app content, everything the end user sees or hears (UI text, `alt`, `aria-label`, error messages, SEO metadata, emails): **<French>**. <Other languages and i18n setup, if any.>
- Code identifiers: English.
- Code comments and documentation: <English>.
- Commit messages and branch names: English (Conventional Commits).
- Never write end-user content in English by default because the code or the instructions are in English.

## Commands
- Install: `<npm ci>`
- Dev server: `<npm run dev>` (<local URL>)
- Lint: `<npm run lint>` / fix: `<npm run lint:fix>`
- Typecheck: `<npm run typecheck>`
- Unit tests: `<npm run test>`
- E2E tests: `<npm run test:e2e>` (Chromium and mobile) / all browsers, before a release: `<npm run test:e2e:all>`
- Docker: `<docker compose up -d>`

## Critical journeys (e2e test required)
- <Login and password reset>
- <Checkout: cart to order confirmation>
- <Contact form (`/contact`)>

## Working rules
- A task is only done when lint, typecheck and unit tests pass, plus the e2e tests of any critical journey changed. Run them before concluding.
- Never make a check pass by weakening it: no `any`, `@ts-ignore` or `eslint-disable` without flagging it and justifying it in a comment; never skip or delete a test, weaken an assertion, lower a threshold or loosen a config to get to green. Fix the cause, or stop and explain why you cannot.
- New business logic or utility functions come with unit tests.
- Any user journey created or changed is covered by an e2e test (`e2e-tests` skill). For the critical journeys above, the test is mandatory and is added or updated in the same change, even when the request does not mention tests.
- Do not add a dependency without saying so.
- Architecture decisions are recorded in `docs/decisions/`: read the related ones before changing the architecture, and flag any change that contradicts one.
- Work that will take several sessions: offer a plan before coding (`plan-work` skill). If `docs/plan.md` exists, read it before starting; "continue" means its next step. Before a delicate step, show the approach and wait for approval. A step is done when its criteria are met, the checks pass and the work is committed: tick it in that commit, once approved.
- When a specific library API or config format matters, check the current documentation (Context7 if available) instead of relying on memory.
- Use the Serena tools (symbol navigation, references, targeted edits) rather than reading whole files. Without Serena, search first, then read only the relevant parts.
- Commit messages follow Conventional Commits (`conventional-commits` skill). Do not commit without approval.

## Project conventions
- <Folder structure, naming, breakpoints, performance budgets, client constraints...>

## Context
- <CI: GitHub Actions on push and PR / no CI>
- <Error monitoring: tool and what is excluded from reports / none>
- <Project-wide deliberate exceptions (perf-exception, a11y-exception...), if any>
