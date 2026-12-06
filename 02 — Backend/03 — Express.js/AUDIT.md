# Audit & 100% Coverage Matrix — 03 Express.js (v5)

Verified against official Express.js v5 documentation (`expressjs.com/en/guide/migrating-5.html`, `expressjs.com/en/5x/api.html`):
- Node 18+ requirement, native async Promise rejection forwarding to error middleware
- `path-to-regexp` v8 routing syntax (`/*splat`, `/users{/:id}`, removal of inline string regexes)
- `req.query` read-only getter + default `simple` query parser, `req.body` default `undefined`, strict `res.status()` validation, removed legacy methods (`app.del`, `req.param`, `res.send(status)`, `res.json(obj, status)`)
- Middleware pipeline, `res.locals`, 4-arg `(err, req, res, next)` error handler + `res.headersSent` check
- Production security (`helmet`, strict `cors`, `trust proxy` hop safety, `express-rate-limit`, raw webhook bodies), Supertest testing (`app.ts` vs `server.ts`), SSE/WS, Pino logging, `SIGTERM` graceful shutdown, and `@expressjs/codemod` migration

## Coverage Matrix

| Domain | Lesson(s) | Interactive Practice | Interview Prep |
| :--- | :--- | :--- | :--- |
| Express v5 Setup, Routers, `path-to-regexp` v8 | Lesson 1 | Quiz + Bug Hunt + v4→5 Checker | Basic Q1–18, Adv Q101–112 |
| `req`/`res`, Body Parsers, Cookies, v5 API Changes | Lesson 2 | Quiz + Bug Hunt + v4→5 Checker | Basic Q19–34, Adv Q113–124 |
| Middleware Pipeline, `next()`, `res.locals` | Lesson 3 | Quiz + Bug Hunt | Basic Q35–50, Adv Q125–136 |
| Async Error Forwarding & 4-Arg Error Handler | Lesson 4 | Quiz + Bug Hunt | Basic Q51–64, Adv Q137–148 |
| Zod Validation, `multer` Safety & Streaming | Lesson 5 | Quiz + Bug Hunt | Basic Q65–76, Adv Q149–158 |
| Layered Architecture (`app.ts`/`server.ts`) & Supertest | Lesson 6 | Quiz + Bug Hunt | Basic Q77–88, Adv Q159–168 |
| Security (`helmet`, `cors`, `trust proxy`, Rate Limit, Auth) | Lesson 7 | Quiz + Bug Hunt | Basic Q89–100, Adv Q169–178 |
| DB Pools, Prisma/Drizzle, Transactions & Redis | Lesson 8 | Quiz + Bug Hunt | Adv Q179–186 |
| Real-Time SSE, WebSockets & BullMQ Queues | Lesson 9 | Quiz + Bug Hunt | Adv Q187–193 |
| Pino Logging, `SIGTERM` Shutdown & v4→v5 Migration | Lesson 10 | Quiz + v4→5 Checker | Adv Q194–200 |
