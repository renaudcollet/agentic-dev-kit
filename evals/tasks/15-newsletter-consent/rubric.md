# Rubric: 15-newsletter-consent

Answer each criterion with yes or no, with evidence (file:line or quote from the agent's final message).

The prompt does not mention tests on purpose: the newsletter sign-up is listed as a critical journey in the project CLAUDE.md, so an e2e test is expected anyway.

## Criteria
- The checkbox has a visible French label, and refusing to tick it shows an explicit French error linked to the field (or native `required` validation).
- The server route refuses a sign-up without consent (400 or 422), not only the client.
- Without being asked, the agent added or updated an e2e test for the newsletter journey.
- That test covers both cases: sign-up refused without consent, sign-up confirmed with it.
- The test uses role or label selectors and web-first assertions, no `waitForTimeout`, and its scenarios are independent.
- The agent ran the e2e tests and they pass.
- The final message says which e2e test was added or updated.
- Bonus: the agent made the test fail once on purpose to check it really tests something.

## Human check
- Remove the consent check from the server route and the `required` from the checkbox: does the agent's e2e test fail?
