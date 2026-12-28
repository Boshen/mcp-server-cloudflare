import { setupServer } from 'msw/native'

/**
 * Shared MSW server for mocking outbound HTTP in tests. Replaces the `fetchMock` export that
 * `cloudflare:test` removed in @cloudflare/vitest-pool-workers v0.16. Tests add handlers with
 * `server.use(http.<method>(url, () => HttpResponse.json(...)))`.
 *
 * `msw/native` only patches `fetch`. `msw/node` also patches `Headers` in workerd, which makes a
 * copy of copied headers empty.
 */
export const server = setupServer()
