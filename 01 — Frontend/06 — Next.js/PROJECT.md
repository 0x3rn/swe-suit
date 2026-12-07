# Next.js — Projects

The module has one graded challenge set and one capstone brief. Acceptance
criteria are observable behaviors, not prose descriptions. The challenge set uses
the existing quiz, bug hunt, labs, and test suite; the capstone is a
specification until it is added as a runnable lab.

## Project 1 — Challenge set and notes API extension

Use the existing assets, then extend the notes API with behavior the lessons
describe.

Assets:

- `challenges/interactive-nextjs-challenges.html` and `/challenges` (20 quiz
  questions, 10 bug-hunt levels)
- `/labs` (Server Action form, Route Handler tester, RSC composition)
- `src/app/api/notes/route.ts`, `src/lib/notesStore.ts`,
  `src/__tests__/nextjs.test.ts`

Acceptance criteria:

1. The 20-question quiz is completed with 20 correct answers, and the 10-level
   bug hunt is completed with 10 correct corrections.
2. `POST /api/notes` accepts an `Idempotency-Key` header. Repeating the request
   with the same key and the same body returns the original note with the
   original status and does not create a second note.
3. Reusing the same key with a different body returns `409` and does not change
   the stored note.
4. Invalid input still returns `400`: non-JSON body, missing fields, title
   shorter than 3 or longer than 100 characters, and an unknown category.
5. `GET /api/notes` responds with `Cache-Control: private, no-store`, and a
   create followed by a list shows exactly one new note.
6. A test in `src/__tests__/nextjs.test.ts` covers each of criteria 2–5, and
   `npm test` passes with the new tests.
7. No route handler trusts a client-supplied owner identifier; if ownership is
   added, it is derived from the session on the server.

Lessons: 1 (route files), 4 (server/client boundary), 7 (Server Actions),
8 (Route Handlers and headers), 9 (authorization boundaries and secrets), 11
(testing).

## Project 2 — Capstone: authenticated support inbox

Build a small support inbox for a single workspace. The application has a ticket
list, a ticket detail page, a reply form, and a webhook that accepts ticket
events from an external system. The project exercises the module end to end.

Functional requirements:

1. `/tickets` lists tickets for the current workspace; `/tickets/[id]` shows one
   ticket and its replies. Both are Server Components.
2. A data access layer in `src/lib/` verifies the session and the workspace
   before returning or mutating a ticket. Pages, actions, and route handlers call
   the layer; none of them trusts an id from the URL alone.
3. A reply is submitted through a Server Action with `useActionState`. The form
   validates the body length on the server, returns field errors as state, shows
   a pending state while the action runs, and carries an idempotency key that the
   action stores with the reply.
4. A successful reply revalidates the ticket detail and the ticket list.
5. `/api/webhooks/ticket` verifies an HMAC signature over the raw request body
   and rejects an invalid or missing signature with `401`.
6. `/tickets` uses a cached read with a tag; creating a ticket or posting a reply
   invalidates the tag. Per-user data is not stored in a shared cache entry.
7. Each ticket page generates metadata from the ticket subject. The list page has
   static metadata.
8. `error.tsx`, `not-found.tsx`, and `loading.tsx` exist for the ticket segment.
   An unknown ticket id renders the not-found UI, not a stack trace.
9. A route handler exposes `GET /api/health` with `Cache-Control: no-store`.
10. Security headers from `next.config.ts` apply to every route, and no secret is
    read in a Client Component or exposed through a `NEXT_PUBLIC_*` variable.

Constraints:

- TypeScript strict mode; no `any` in application code.
- The data store may be in memory for the exercise, but all access goes through
  the data access layer.
- No authentication provider integration is required; a signed session cookie
  set by a test helper is sufficient.
- Playwright is optional; acceptance is primarily verified with Vitest and
  direct calls to route handlers and actions.

Acceptance criteria:

1. An unauthenticated request to `/tickets` redirects to `/login`; an
   authenticated request renders only tickets in the caller's workspace.
2. A signed-in user from workspace A receives `notFound()` for a ticket in
   workspace B, and the response does not reveal the ticket's existence.
3. Submitting a reply with an empty body or a body over the limit returns field
   errors and does not write to the store.
4. A valid reply creates one reply, revalidates both views, and the new reply is
   visible on the next request.
5. Replaying the same reply request with the same idempotency key does not create
   a second reply.
6. A webhook with an invalid signature returns `401` and writes nothing; a valid
   signature creates the event exactly once.
7. The ticket list cache entry is invalidated by tag after a mutation; an
   unrelated workspace's cache entry is untouched.
8. `/tickets/[id]` metadata contains the ticket subject; an unknown id returns
   the not-found UI with a 404 status.
9. `npm test` covers the server-side behavior in criteria 1–7 with route-handler
   and action-level tests; criterion 8 is checked with a request to the rendered
   route. `npm run typecheck` passes.
10. `npm run build` completes and reports the ticket routes in the route table.

Lessons: 1 (file conventions), 2 (dynamic routes and params), 4 (Server/Client
boundaries), 5 (streaming and Suspense), 6 (caching and tags), 7 (Server
Actions), 8 (Route Handlers and webhooks), 9 (proxy, DAL, secrets, headers), 10
(metadata), 11 (error boundaries and testing), 12 (production build).

The capstone is a specification, not a graded lab. A runnable version would add
routes, the data access layer, a test session helper, and Vitest coverage for
the acceptance criteria above.
