---
name: data-state
description: Client-side data and state rules for Vue and Nuxt - where state lives, data fetching, stale responses, retries, optimistic updates with rollback, persistence (localStorage), URL state, loading, empty and error states. Apply when fetching or mutating data from a component, composable or store, building a cart, favourites, search, filters or pagination, persisting state in the browser, adding Pinia or TanStack Query, or handling network errors and offline use.
---

# Data and state

Works for Vue alone and for Nuxt: check which one the project uses (`nuxt.config.*` or `vite.config.*`) and apply the matching lines. Use the simplest level that covers the need (`code-simplicity`): these rules do not justify adding a store, a cache or a library.

## Where state lives
Take the first that fits:
1. Derivable from other state: `computed`, never stored.
2. Must survive a shared link or the back button (filters, sort, search, page): the URL.
3. Used by one component: local `ref`.
4. Data owned by the server: the fetching layer's cache. Do not copy it into a store.
5. Client state shared between distant components (cart, preferences): a composable or Pinia.

- Server rendering (Nuxt or Vue SSR): no shared state in a module-level `ref`, it leaks between users. Nuxt: `useState` or Pinia. Vue SSR: one store instance per request. In a client-only Vue app, a module-level `ref` in a composable is fine.
- Async status: one union (`'idle' | 'pending' | 'success' | 'error'`), not several booleans that can contradict each other. A state machine library only for a multi-step flow whose transitions are hard to follow.

## Fetching
- Nuxt: `useFetch` or `useAsyncData` for data needed at render, with a key that includes every parameter; `$fetch` in event handlers, never alone in `setup` (it runs twice).
- Vue: one composable per resource exposing data, status, error and retry. TanStack Query (`@tanstack/vue-query`) when several screens share cached data that needs invalidation; not for one or two requests.
- Native `fetch` does not reject on 4xx and 5xx: check `response.ok`.
- Stale responses: when the input changes, abort the previous request so an old answer never overwrites a newer one. Vue 3.5+: `onWatcherCleanup`, called before any `await`; Nuxt: pass on the handler's `signal`. An abort is not an error to display.
- Search field: debounce (about 300 ms) and abort.
- Timeout on every request (`AbortSignal.timeout`, or the `timeout` option in Nuxt).
- Automatic retry: only idempotent requests, on network errors, 429 and 5xx, a few attempts with increasing delay.
- Third-party API: validate the response once, where it enters the app. A TypeScript type checks nothing at runtime.

## Mutations and optimistic updates
- Optimistic only when failure is rare and reversible (cart quantity, favourite). Never for a payment, an order or a booking.
- Sequence: cancel in-flight reads of the same data, keep what is needed to undo, apply, send. On failure: undo, say so and offer a retry. On success: align with the server's answer.
- Concurrent changes: undo only the item concerned. Restoring a snapshot of the whole list erases the changes made in the meantime.
- Same item changed several times quickly: send requests in order, or ignore every answer but the last one's.
- Send the target value (`quantity: 3`), not a delta (`+1`): a replay stays harmless.
- Demo APIs accept writes without storing them: refetching after success would undo the change. Keep the local state as reference and say so in the code.

## Persistence in the browser
- `localStorage` for small, non-sensitive data; IndexedDB for large data. Tokens: see `security-frontend`.
- Stored data is untrusted input: versioned format, read in a `try/catch`, validated, default value if it is corrupted or outdated.
- Writing can fail (quota, blocked storage): the app keeps working in memory.
- Cart: store identifiers and quantities. Any stored name or price is for display while loading, refreshed afterwards; the server recomputes prices, stock and totals.
- Server-rendered or prerendered page: read storage after mount, otherwise hydration mismatches; a cookie if the first render needs the value. Client-only app: read when the store is created, to avoid a flash of empty state.
- Several tabs: listen to the `storage` event when a stale tab could overwrite newer data.

## State in the URL
- Query parameters are untrusted input: parse, validate, fall back to the default. Leave default values out of the URL.
- The URL is the source of truth: derive the filters from the route, do not keep a second copy synchronised by `watch`.
- `router.replace` while typing, `router.push` for a deliberate choice, so the back button stays useful. Changing a filter resets the page number.
- Public site: sort and filter combinations have the unfiltered page as canonical, unless one is a page meant for search (other canonical rules: see `seo`).

## What the user sees
- Every async area handles loading, empty, error and success. "No results" (with a way to clear the filters) differs from "nothing yet".
- Error: what failed in plain words and a retry button, no raw message. If a refresh fails, keep the data already shown.
- A failing area does not take the page down. Nuxt: `<NuxtErrorBoundary>` (client-side errors only). Vue: a small boundary component with `onErrorCaptured` returning `false`, which then reports the error itself; `app.config.errorHandler` for the rest.
- Non-optimistic submission: block double submits while pending.
- Offline: a failed request is the proof, `navigator.onLine` only a hint.
- Highlighted search terms: split the text and render `<mark>` elements, never `v-html`.
- Announcing changes and errors: see `accessibility`. Space reserved while loading: see `web-performance`.

## Verification
Test the cases that apply, with a mocked network:
- the mutation fails: state restored, message shown;
- two quick changes, the first one fails: the second is kept;
- a slow response arrives after a newer one: ignored;
- reload: state restored; corrupted storage: the app starts with the default;
- back button and shared link: same filters, same results.
