# 11 — Spring Boot

A twelve-lesson module on Spring Boot 4.2, Spring Framework 7.1 and Spring Security 7.2 on the
Java virtual machine: the container, configuration, HTTP APIs, outbound clients, persistence,
security, virtual threads, messaging, Spring AI, testing, observability and packaging. Coverage is
scoped to the lesson list; the module does not claim complete coverage of the Spring portfolio.

## Contents

| Path | Purpose |
| --- | --- |
| `index.html` | Module overview: purpose, prerequisites, outcomes, lesson table, practice assets, coverage notes, out-of-scope list. |
| `01 — Core Lessons/1. whatIsSpringBoot4IocDiAutoConfigurationAndBeanRegistrar.html` | IoC container, constructor injection, component scanning, auto-configuration, `BeanRegistrar`. |
| `01 — Core Lessons/2. configurationPropertiesProfilesSecretsAndSslBundles.html` | Typed configuration records, profiles, precedence, secret sources, SSL bundles. |
| `01 — Core Lessons/3. restControllersValidationApiVersioningJackson3AndProblemDetail.html` | REST controllers, Bean Validation, Jackson 3, API versioning, `ProblemDetail`. |
| `01 — Core Lessons/4. restClientHttpExchangeSsrfProtectionAndSpringGrpc.html` | `RestClient`, `@HttpExchange`, timeouts, SSRF address filtering, Spring gRPC. |
| `01 — Core Lessons/5. springData4JpaHibernate7JdbcClientFlywayAndTransactions.html` | Spring Data, JPA/Hibernate, `JdbcClient`, `@Transactional`, Flyway. |
| `01 — Core Lessons/6. springSecurity7FilterChainJwtOauth2MfaAndMethodSecurity.html` | Security filter chain, OAuth2 resource server, JWT, MFA, method security. |
| `01 — Core Lessons/7. virtualThreadsResilienceRetryableConcurrencyLimitAndAsync.html` | Virtual threads, retries, concurrency limits, `@Async` and scheduling. |
| `01 — Core Lessons/8. cachingEventsMessagingKafkaRabbitAndTransactionalOutbox.html` | Caching, transaction-aware events, Kafka/Rabbit, transactional outbox. |
| `01 — Core Lessons/9. springAi2ChatClientStructuredOutputToolsAndRag.html` | Spring AI `ChatClient`, structured output, tool calling, retrieval, advisors. |
| `01 — Core Lessons/10. testingSpringBootRestTestClientSlicesAndTestcontainers.html` | `RestTestClient`, test slices, Testcontainers, WireMock. |
| `01 — Core Lessons/11. actuatorOpenTelemetryStructuredLoggingAndHealthProbes.html` | Actuator endpoints, OpenTelemetry, structured logging, health probes. |
| `01 — Core Lessons/12. packagingLayeredDockerBuildpacksAotLeydenAndProductionOps.html` | Layered images, buildpacks, CDS/AOT cache, GraalVM Native Image, shutdown. |
| `01 — Core Lessons/spring-styles.css` | Shared style sheet. Unchanged. |
| `02 — Practice & Challenges/interactive-spring-challenges.html` | Existing quiz, bug hunt and generator. Not rewritten. |
| `03 — Interview Prep/1. SpringBootBasic.js` | Existing question bank, Q1–100. Not rewritten. |
| `03 — Interview Prep/2. SpringBootAdvanced.js` | Existing question bank, Q101–200. Not rewritten. |
| `PROJECT.md` | Practice brief and capstone brief with acceptance criteria mapped to lessons. |
| `AUDIT.md` | Audit record, corrections, verification and unverified items. |

## How to use the module

Open `index.html` in a browser. The lesson pages and their demonstrations run offline. Suggested
sequence: read a lesson, run its demonstration, answer the review questions without notes, then use
the practice arcade and interview banks for revision. The Java sources shown in lessons require a
JDK 25 or later and a Maven or Gradle project to compile; they are stated with their expected effect
rather than executed in the browser.

## Documentation checked

Documentation and releases were checked on 2026-12-22. Spring recommends a supported release; the
versions below are the ones named in the lessons.

| Source | Version checked | URL |
| --- | --- | --- |
| Spring Boot reference | 4.2.0 | https://docs.spring.io/spring-boot/ |
| Spring Framework reference | 7.1.1 reference; 7.1.0 managed by Boot 4.2.0 | https://docs.spring.io/spring-framework/reference/ |
| Spring Security reference | 7.2.1 reference; 7.2.0 managed by Boot 4.2.0 | https://docs.spring.io/spring-security/reference/ |
| Spring Data JPA reference | 4.2.1 | https://docs.spring.io/spring-data/jpa/reference/ |
| Spring AI reference | 2.1.1 | https://docs.spring.io/spring-ai/reference/ |
| Jakarta Bean Validation | 3.1 | https://beanvalidation.org/ |
| JUnit 5, Testcontainers, WireMock | Current documentation | https://junit.org/junit5/ , https://java.testcontainers.org/ , https://wiremock.org/docs/ |
| OpenJDK JEPs (virtual threads, pinning, AOT) | Current JEP pages | https://openjdk.org/jeps/ |
| GraalVM Native Image, Cloud Native Buildpacks, Kubernetes probes | Current documentation | https://www.graalvm.org/latest/reference-manual/native-image/ , https://buildpacks.io/docs/ , https://kubernetes.io/docs/ |

## Coverage matrix

| Documentation area | Lesson(s) |
| --- | --- |
| IoC container, dependency injection, component scanning, auto-configuration, conditions, bean registration | 1 |
| Externalized configuration, `@ConfigurationProperties`, profiles, precedence, secrets, SSL bundles | 2 |
| Spring MVC, REST controllers, Bean Validation, Jackson 3, API versioning, `ProblemDetail` | 3 |
| `RestClient`, declarative HTTP interfaces, timeouts, SSRF controls, gRPC | 4 |
| Spring Data repositories, JPA/Hibernate mapping, `JdbcClient`, transactions, Flyway migrations | 5 |
| Servlet security filter chain, OAuth2 resource server, JWT validation, MFA, method security | 6 |
| Virtual threads and pinning, retries, concurrency limits, `@Async`, scheduling | 7 |
| Cache abstraction, transaction-aware events, Kafka, Rabbit/JMS, transactional outbox | 8 |
| Spring AI `ChatClient`, structured output, tool calling, retrieval, advisors | 9 |
| Testing: `RestTestClient`, context caching, slices, Testcontainers, WireMock | 10 |
| Actuator endpoints and exposure, OpenTelemetry export, structured logging, Kubernetes probes | 11 |
| Layered images, buildpacks, CDS/AOT, GraalVM Native Image, graceful shutdown | 12 |

## Known gaps and decisions

| Gap | Decision |
| --- | --- |
| Spring Batch, Integration, Cloud, Modulith, WebFlux reactive stack | Out of scope. Lesson 8 mentions Modulith as an outbox-related option only. |
| OAuth 2.0 authorization server / identity provider implementation | Out of scope. Lesson 6 covers resource-server validation. |
| Maven and Gradle setup, JDK installation, IDE configuration | Out of scope. Lesson 1 assumes a working build. |
| Kubernetes, ingress, service mesh, infrastructure as code | Out of scope; lessons 11 and 12 cover application-side behavior only. |
| Database administration, capacity planning, model-provider pricing and benchmarks | Out of scope. |
| Compiling or executing the Java examples in a live Spring application | Deferred. No JDK, Maven, Gradle, database or container runtime was available on the authoring host. |
| Rewriting the practice arcade, interview banks or style sheet | Out of scope by instruction. They retain older version labels. |
| Real-browser rendering and demonstration interaction | Deferred. Scripts were syntax-checked and element identifiers verified; no browser automation was run. |

## Verification performed

- `node apply-lessons.mjs --track backend --module "11 — Spring Boot" --no-build --no-report`
  reports **0 errors and 0 warnings** for all twelve lessons and the three module documents.
- A preservation check against git `HEAD` confirmed that every lesson kept its element IDs,
  stylesheet link and interactive demo classes, and that its inline script still targets the same
  elements. Inline script message text was edited in all twelve lessons; the wiring is unchanged.
- Every local `href` and stylesheet path in `index.html` and the lessons resolves.
- The twelve lesson scripts parse, and every `getElementById` target exists in its page.

## Not verified

- Compilation or execution of any Java or Spring snippet, including Flyway migrations, Testcontainers
  tests, Spring Security configuration, Kafka and Spring AI examples.
- Behaviour of the demonstrations in a real browser; only static checks were performed.
- The current content of the external references beyond the pages consulted during the rewrite.
- Claims and version labels in the practice arcade and interview banks; those files were not touched.
- HTML conformance under the W3C Nu validator and independent human review.

`README.md` and `AUDIT.md` were written by the integrator after the lesson rewrite agents stopped;
the content above reflects what the completed lessons state and what was actually checked.
