---
name: e2e-tests
description: Conventions for writing and maintaining end-to-end tests (Playwright by default): what to test, selectors, data, authentication, stability, automated accessibility checks, which browsers to run and when, running in GitHub Actions and Docker. Apply when creating or changing a user journey (form, checkout, authentication, navigation), writing or fixing an e2e test, or configuring test CI.
---

# End-to-end tests

If the project already uses another tool (Cypress...) or other conventions, follow what exists and adapt these rules.

## When to write a test
- Journeys listed under "Critical journeys" in the project CLAUDE.md always have an e2e test. Creating or changing one means adding or updating its test in the same change, even when the request does not mention tests.
- Without such a list, a **critical journey** is: authentication, sign-up (account, newsletter), checkout or ordering, contact or application form, payment, core product feature. Same rule.
- For every bug fixed on a journey: a test that reproduces it.
- Say in the final report which e2e test was added or updated. If it cannot be written or run (no test environment, missing data), say so explicitly: never skip it silently.
- Do not test in e2e what a unit test covers better (calculations, formatting, isolated logic). E2E checks that a user can complete a journey.
- 3D, canvas or WebAR experiences: test the shell (loading, no console errors, HTML controls, fallback screen when WebGL or the camera is unavailable), not the rendering itself. Memory is the exception: a leak test checks that `renderer.info.memory` returns to its initial values after repeated opening and closing (see "Regression guards" in the `performance-memory` skill).

## Structure
- One file per journey or feature in `tests/e2e/` (or the existing folder).
- One test = one readable user scenario, named after the expected behaviour: `test("a visitor can add a product to the cart and see the total")`.
- `test.describe` to group, `test.step` to make long journeys readable in reports.
- Independent tests: no test depends on another or on execution order.
- Page objects only when the same sequence is reused across several files (otherwise, see the `code-simplicity` skill). Simple helper functions are often enough.

## Selectors
In order of preference:
1. `getByRole` with the accessible name (`getByRole("button", { name: "Submit" })`)
2. `getByLabel`, `getByPlaceholder`, `getByText`
3. `getByTestId` (`data-testid`) when nothing accessible fits (canvas, purely visual elements)
Never a CSS selector tied to style or structure (`.btn-primary`, `div > span:nth-child(2)`). An element that cannot be found by its role is often an accessibility issue too: flag it.

## Stability
- No `waitForTimeout`. Use web-first assertions that wait on their own (`await expect(locator).toBeVisible()`, `toHaveText`, `toHaveURL`).
- Wait for an observable state (network response with `waitForResponse`, visible element), never a duration.
- Server-rendered apps (Nuxt): wait for hydration before interacting, otherwise a click can submit a form natively and reload the page. Nuxt: `page.waitForFunction(() => window.useNuxtApp?.().isHydrating === false)` after `goto`, or `waitForHydration` from `@nuxt/test-utils`.
- Disruptive GSAP or CSS animations: `reducedMotion: "reduce"` in the config, if the site respects `prefers-reduced-motion` (see the `accessibility` skill).
- A flaky test is fixed or quarantined (`test.fixme` with the reason); it does not stay as a random failure.

## Data and state
- Each test creates its own data (through the API or fixtures) and does not rely on state left by another test.
- Dedicated test database (Docker container, test Supabase project, `.env.test`), never production.
- Authentication: log in once in a `setup` project and reuse the state (`storageState`), except for tests of the login journey itself.
- Mock (`page.route`) only third-party services out of your control (payment, maps, external APIs), not the project's own back end.

## Useful assertions beyond the journey
- No unexpected console errors: listen to `page.on("console")` and `page.on("pageerror")` on critical journeys.
- Automated accessibility with `@axe-core/playwright` on key pages (does not replace manual keyboard checks).
- Responsive: critical journeys also run on the mobile projects (see "Browsers").
- Visual regression (`toHaveScreenshot`) only on stable areas, never on an animated canvas.

## Browsers
Declare every project in `playwright.config` and choose at run time with `--project`, rather than commenting projects out:

| When | Projects | Script |
|---|---|---|
| Local development, every pull request | Chromium and a mobile Chromium (`devices["Pixel 7"]`) | `test:e2e` |
| Main branch or nightly, and before a release | all, with Firefox, WebKit and a mobile WebKit (`devices["iPhone 13"]`) | `test:e2e:all` |

- `test:e2e`: `playwright test --project=chromium --project="Mobile Chrome"` (the project names of the config). `test:e2e:all`: `playwright test`.
- iPhone and iPad profiles run on WebKit: they need that browser installed.
- Bug specific to one browser: reproduce it with that project alone (`--project=webkit`).
- Playwright's WebKit is close to Safari, not identical: camera, WebAR, video and payment sheets are also checked on a real iPhone.
- "Executable doesn't exist" means a missing browser, not a failing test: `playwright install firefox webkit`, to run again after a Playwright update.

## Configuration and CI
- `webServer` in `playwright.config` to start the app, or `docker compose up` in CI.
- In CI: `retries: 2`, `trace: "on-first-retry"`, `screenshot: "only-on-failure"`, `video: "retain-on-failure"`.
- GitHub Actions: HTML report and traces uploaded as artifacts on failure, sharding (`--shard`) when the suite grows long.
- Install only the browsers the job runs (`playwright install --with-deps chromium` on pull requests). Do not cache them: Playwright advises against it, restoring the cache takes about as long as the download.
- `test:e2e` and `test:e2e:all` scripts in `package.json`, usable identically locally and in CI.

## After writing
Run the test at least twice to check it is stable (the `e2e-runner` subagent can do this), and make it fail on purpose once (by breaking the assertion) to check it actually tests something.
