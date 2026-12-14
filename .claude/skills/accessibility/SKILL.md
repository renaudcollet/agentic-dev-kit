---
name: accessibility
description: Accessibility rules (WCAG 2.2 AA, RGAA, ARIA, keyboard navigation) to apply when writing or editing a Vue/Nuxt component, a Twig template or any interactive element (button, link, form, modal, menu, carousel, tabs). Also use to audit the accessibility of a page or component, or for French legal obligations (accessibility statement).
---

# Accessibility

Apply these rules while writing code, not only during review.

## Rule status
These rules are the default behaviour. Some experiences cannot meet all of them (canvas game, 3D scene, camera-centred WebAR, contrast imposed by the art direction). Deviate only deliberately:
1. Add an `a11y-exception:` comment in the code: criterion concerned, reason, planned compensation.
2. **Non-negotiable baseline, even with an exception**: equivalent accessible information or alternative (text, simplified version, content outside the canvas), a keyboard way to leave or skip the experience, focus never trapped without an exit, `prefers-reduced-motion` respected, no more than 3 flashes per second.
3. When the agent introduces an exception itself, it says so in its reply for approval.
Never "fix" a documented exception unless asked.

## Standards
- Target: WCAG 2.2 AA. In France, the RGAA: 4.1.2 (WCAG 2.1, 106 criteria) until RGAA 5 (WCAG 2.2, announced for December 2026) is published; check the version in force on accessibilite.numerique.gouv.fr. These rules cover both.
- Legal obligation (public bodies, large companies, and since June 2025 most consumer services including e-commerce, under the European Accessibility Act): whether the client is subject is their call, ask. If so: an accessibility statement page, a footer mention "Accessibilité : non / partiellement / totalement conforme" linking to it, and a multi-year plan for public bodies and large companies.
- A conformity rate comes only from a full manual audit, never from an automated scan.

## Semantics first
- Use the native HTML element before any ARIA: `<button>` for an action, `<a href>` for navigation, `<dialog>`, `<details>`, `<fieldset>/<legend>`.
- No clickable `div` or `span`. If unavoidable: `role`, `tabindex="0"`, handle `Enter` and `Space`.
- One `<h1>` per page, heading hierarchy without skipped levels.
- Landmarks: `header`, `nav`, `main`, `footer`, with an `aria-label` when there are several `nav`.
- Real lists; data tables with `th`, `scope` and `caption`; a `title` on every `iframe`; `lang` on passages in another language.
- Explicit link text (no lone "click here" or "read more"); an accessible name starts with the visible text.
- Navigation, help and contact links at the same place and in the same order on every page.

## Keyboard and focus (always checked)
- Every interactive element is reachable by keyboard, in a logical order: no positive `tabindex`, no keyboard trap.
- Visible focus: never remove `outline` without a replacement (`:focus-visible`), never hidden by a sticky header, cookie banner or chat button (`scroll-padding-top`).
- Modals: focus moved in on open, trapped inside, `Escape` closes, focus returned to the trigger on close.
- Menus and dropdowns: arrow keys, `Escape`, `Home`/`End` when the ARIA pattern requires them.
- "Skip to content" link at the start of the page.

## ARIA
- `aria-expanded` and `aria-controls` on triggers of collapsible content.
- `aria-current="page"` on the active navigation link.
- `aria-live="polite"` or `role="status"` for dynamic messages (added to cart, errors, loading).
- No `aria-label` that contradicts the visible text. Accessible names, `alt` texts and announcements are written in the site's content language (see the project's CLAUDE.md), never in English by default.
- Decorative icons: `aria-hidden="true"`. Icon-only buttons: accessible name required.

## Forms
- Every field has an associated `<label>` (a placeholder is never the only label); required fields indicated in text.
- Errors: explicit text suggesting the fix, linked via `aria-describedby`, `aria-invalid="true"`, focus on the first invalid field.
- `autocomplete` set on identity, address and payment fields. Never ask again for information already given in the same journey.
- Login: paste and password managers allowed, no cognitive test (puzzle, transcription) without an alternative.

## Visual
- Contrast: 4.5:1 for text, 3:1 for large text (24 px, or 18.66 px bold), UI components, icons and focus indicators.
- Information is never conveyed by colour alone.
- Touch targets of at least 24×24 px (aim for 44×44 on mobile). Dragging (slider, drag and drop, map) always has a click or button alternative.
- `prefers-reduced-motion` respected, including GSAP and Three.js animations: disable or reduce them.
- Anything moving or scrolling on its own for more than 5 s (carousel, marquee, background video) can be paused; time limits can be extended.
- Zoom to 200% without loss; at 320 px CSS width (400% zoom), no horizontal scrolling; increased text spacing (WCAG 1.4.12) loses nothing.

## Media
- Meaningful `alt` on informative images, `alt=""` on decorative ones.
- Videos: captions, transcript for audio content, no autoplay with sound, accessible controls.
- Canvas (Three.js, Phaser): text alternative and keyboard controls, or equivalent content outside the canvas.

## Vue/Nuxt specifics
- `useHead` for `lang` on `<html>` and a unique `title` per page.
- Route change: announce the new page (focus on the `h1` or an `aria-live` region).
- Dynamic ARIA attributes bound to the real state (`:aria-expanded="isOpen"`).

## Audit (when asked)
1. Scope: the pages given, otherwise a sample: home, one page per template, contact, legal notice, accessibility statement, the critical journeys of the project CLAUDE.md.
2. Automated: axe (`@axe-core/playwright`, Lighthouse) on each page. It finds only part of the issues.
3. Manual, in the browser: keyboard only through each page and journey; accessibility tree (headings, landmarks, names, states); 320 px width and 200% zoom; text spacing; contrasts a tool cannot compute (text over images, gradients, hover and focus states); `prefers-reduced-motion`.
4. Left to a human, and listed as such: screen readers (NVDA with Firefox or Chrome, VoiceOver on macOS and iOS), relevance of `alt` and link texts when in doubt.

For each issue: page, file and line, WCAG criterion (plus the RGAA criterion if the project targets the RGAA, taken from the official list, never from memory), severity (blocking / major / minor), proposed fix in code. For a whole-site audit, use the `a11y-auditor` subagent.
