# Audit & 100% Coverage Matrix — 04 NestJS (v11)

Verified against official NestJS v11 documentation (`docs.nestjs.com`):
- Native Express v5 & Fastify v5 platform adapters, named wildcard routes (`*splat`)
- `@Module()` encapsulation, reference-based Dynamic Module caching in NestJS 11, IoC container, custom providers (`useClass`/`useValue`/`useFactory`/`useExisting`), scopes (`DEFAULT` vs. `REQUEST` bubbling vs. `TRANSIENT`)
- Exact Request Lifecycle: Middleware → Guards → Interceptors (before) → Pipes → Handler → Interceptors (after) → Exception Filters
- Global `ValidationPipe` (`whitelist`, `forbidNonWhitelisted`, `transform`), NestJS 11 built-in `ParseDatePipe`, `ClassSerializerInterceptor` (`@Exclude()`), `@nestjs/swagger`
- `HttpAdapterHost` Exception Filters, NestJS 11 native `ConsoleLogger({ json: true })`, `@nestjs/config` fail-fast validation
- `APP_GUARD`, `@Public()`, `@Roles()` + `Reflector`, `@nestjs/throttler`, Prisma/Drizzle/TypeORM + `@nestjs/terminus`, `@nestjs/testing` (`Test.createTestingModule` + `overrideProvider`), `@nestjs/bullmq`, WebSockets, Microservices, `rawBody: true`, and `enableShutdownHooks()`

## Coverage Matrix

| Domain | Lesson(s) | Interactive Practice | Interview Prep |
| :--- | :--- | :--- | :--- |
| Architecture, `@Module()`, Express v5 & Fastify v5 | Lesson 1 | Quiz + Bug Hunt | Basic Q1–16, Adv Q101–112 |
| Controllers, Routing, `@Res()` Trap, `@CurrentUser()` | Lesson 2 | Quiz + Bug Hunt | Basic Q17–30, Adv Q113–122 |
| DI Container, Custom Providers, Scopes & Dynamic Modules | Lesson 3 | Quiz + Bug Hunt | Basic Q31–48, Adv Q123–136 |
| Request Lifecycle (Middleware, Guards, Pipes, Interceptors, Filters) | Lesson 4 | Quiz + Bug Hunt + Lifecycle Lab | Basic Q49–64, Adv Q137–150 |
| `ValidationPipe`, `ParseDatePipe`, Serialization & Swagger | Lesson 5 | Quiz + Bug Hunt | Basic Q65–76, Adv Q151–162 |
| Exception Filters, NestJS 11 JSON Logger & `ConfigModule` | Lesson 6 | Quiz + Bug Hunt | Basic Q77–86, Adv Q163–172 |
| Global `APP_GUARD`, `@Public()`, `@Roles()`, Throttler | Lesson 7 | Quiz + Bug Hunt | Basic Q87–100, Adv Q173–182 |
| Databases (Prisma/Drizzle/TypeORM) & `@nestjs/terminus` | Lesson 8 | Quiz + Bug Hunt | Adv Q183–188 |
| `@nestjs/testing` Unit & Supertest E2E | Lesson 9 | Quiz + Bug Hunt | Adv Q189–194 |
| BullMQ, Cron, WebSockets, Microservices & `enableShutdownHooks()` | Lesson 10 | Quiz + Bug Hunt | Adv Q195–200 |
