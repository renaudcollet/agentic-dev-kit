# Changelog

## Unreleased
- Manual skill `clarify-brief`: clarifies a brief one question at a time and writes `docs/brief.md` with decisions, assumptions and questions for the client. Suggested by `templates/CLAUDE-personal.md`.
- Skill `seo`: technical SEO and generative search (server-rendered content, metadata, canonical, hreflang, sitemap, AI crawlers, structured data, local business pages) and recommendations outside the code for the client. `clarify-brief` gains a search visibility branch.
- Evaluation task `13-local-workshops`.
- `reviewer` flags any weakened quality bar in the diff (suppressions, skipped or deleted tests, weakened assertions, lowered thresholds, loosened config). Same rule in `CLAUDE-template.md` and `templates/CLAUDE-personal.md`. Evaluation task `14-review-weakened-bar`.
- `security-backend`: SSRF, AI and LLM features, dependency supply chain, personal data (GDPR).
- `performance-memory`: 3D asset rules (KTX2 with ETC1S or UASTC, texture size, Draco or Meshopt, merged meshes, USDZ for iOS AR Quick Look) and regression guards: dependency-free `scripts/check-assets.mjs` with `assets-budget.example.json`, Size Limit, 3D leak test, Lighthouse CI as a warning. `project-setup` asks about performance budgets; `e2e-tests` points to the leak test.
- `reviewer`: correctness axis (does what was asked, edge cases, tests that really test), reads the tests first.
- E2E coverage of critical journeys: `CLAUDE-template.md` gains a "Critical journeys (e2e test required)" section, filled in by `project-setup`; `e2e-tests` makes the test mandatory for these journeys even when the request does not mention tests; `reviewer` reads `e2e-tests` and flags a changed critical journey without an e2e test (blocking if listed in CLAUDE.md, major otherwise). Evaluation task `15-newsletter-consent`, bonus criterion in `02-contact-validation`.
- `e2e-tests`: wait for hydration on server-rendered apps before interacting.
- `performance-memory`: diagnosing a WebGL context lost on a single device (GPU driver bug, known PowerVR shadow map case, workaround by GPU family only when reproduced), logging context loss.
- `sync.ps1`: the kit-internal `eval-grader` agent is no longer copied into projects (the exclusion missed the `.md` extension).
- Skill `web-performance`: Core Web Vitals targets (field vs lab), LCP, images and media, lazy loading and facades, JS and lazy hydration, third-party scripts, fonts, cache, CLS, INP. Page-loading rules move there from `performance-memory` (now rendering, memory and 3D) and `seo`/`responsive` point to it instead of repeating them. `perf-profiler` measures Core Web Vitals on key pages, not only heavy experiences; `reviewer` reads the new skill.
- `accessibility`: RGAA and legal obligations (accessibility statement, footer mention), missing WCAG 2.2 criteria (focus not obscured, dragging alternative, redundant entry, accessible authentication, consistent help), pause on moving content, reflow at 320 px, text spacing, tables and links, audit procedure. New `a11y-auditor` subagent for whole-page audits in a browser. `clarify-brief` asks about the legal obligation.
- `sync.ps1`: text files are hashed with normalized line endings, so a CRLF checkout (`core.autocrlf=true`) is no longer treated as a locally adapted file. Hashes recorded by earlier syncs stay valid.
- Skill `data-state`, for Vue alone and Nuxt: where state lives, fetching and stale responses, retries, optimistic updates with rollback, browser persistence, URL state, loading, empty and error states. `reviewer` reads it. `web-performance` and `seo` gain the Vue-without-Nuxt equivalents of their Nuxt rules.
- Manual skill `decision`: compares the options for one technical choice and records it in `docs/decisions/`. `reviewer` and `CLAUDE-template.md` take these records into account.
- `eval-grader` runs on `sonnet`: same grades as `opus` on 31 criteria (two saved runs, two runs with seeded defects), but wrong totals, so the score now comes after the table and `run-evals` recounts it. Results files state the grader model.
- README: how to run a subagent on another model (one run, one project, the kit); corrected the note on `CLAUDE_CODE_SUBAGENT_MODEL`, which no longer overrides the `model:` field on its own.
- `project-setup`: asks about error monitoring in production and sets it up if approved (production only, private source maps, no personal data in reports); creates or completes the project README (overview, getting started, architecture, production).
- `project-setup`: checks that the project pins its Node version (`.nvmrc` by default, a `volta` field only where Volta is already used, since it is no longer maintained) and that the CI reads it from there; pnpm version in `packageManager`.
- `CLAUDE-template.md`: rule to use the Serena tools (symbol navigation, targeted edits) rather than reading whole files, kept by `project-setup` only where Serena is used. README: how to install Serena.
- `.claude/README.md`, copied into projects by `sync.ps1`: origin of the kit with a link to its repository, how to use it, how to change a file, license notice. `project-setup` links to it from the project README.
- `sync.ps1` and `reset-work.mjs`: the personal `.claude/settings.local.json` is no longer copied. `reset-work.mjs` also excludes `eval-grader` again (missing `.md` extension).
- `e2e-tests`: which browsers to run and when (`test:e2e` on Chromium and mobile for development and pull requests, `test:e2e:all` on every browser for the main branch or nightly and before a release); CI installs only the browsers it runs and no longer caches them, as Playwright advises. `project-setup`, `CLAUDE-template.md` and `e2e-runner` follow.
- Skill `plan-work`: offers a plan when work will span several sessions, splits it into deliverable steps with acceptance criteria and tests, and tracks progress in `docs/plan.md`; "continue" resumes at the next step. Not a manual skill, so there is no command to remember. `CLAUDE-template.md` gains the matching rule.

## 2026-11-16: initial release
- Skills: `accessibility`, `security-frontend`, `security-backend`, `code-simplicity`, `responsive`, `performance-memory`, `e2e-tests`, `conventional-commits`.
- Manual skill: `project-setup` with `CLAUDE-template.md`.
- Subagents: `reviewer` (opus), `perf-profiler` (opus), `e2e-runner` (sonnet).
- Deliberate exception markers (`perf-`, `a11y-`, `responsive-`, `simplicity-`, `security-exception:`).
- `scripts/sync.ps1`, sample `mcp/.mcp.json`, `templates/CLAUDE-personal.md`.
- Evaluation suite in `evals/`: reference Nuxt project, 12 tasks with automated checks, rubrics and Playwright specs, `reset-work.mjs` and `check.mjs` scripts, `/run-evals` skill and `eval-grader` subagent (kit-internal, excluded from sync).
- Languages section in the project template; content language asked by `project-setup`.
- English README with a French version (`README.fr.md`). Maintenance guidelines. MIT license.
