# AUDIT — `02 — Backend / 11 — Spring Boot`

## Official Documentation Verification Scope
Cross-checked against official `spring.io` release notes and reference documentation:
- **Spring Boot 3.5 (May 2025):** Structured logging stacktrace controls, Actuator SSL certificate expiry metrics, `spring.config.import=env:...`, `@ConditionalOnBooleanProperty`.
- **Spring Boot 4.0 & Spring Framework 7.0 (Nov 2025):** Jakarta EE 11 baseline (Servlet 6.1 / Tomcat 11+, JPA 3.2 / Hibernate 7, Bean Validation 3.1), Java 25 LTS first-class support, modularized Boot starters/auto-configs, **Jackson 3 (`tools.jackson.*`)**, **JSpecify** null safety (`org.jspecify.annotations.*`), **Native API Versioning** (`@GetMapping(version = "2.0")`, `spring.mvc.apiversion.*`, RFC 9745), declarative `@HttpExchange` Service Clients, `RestTestClient`, built-in `@EnableResilientMethods` (`@Retryable` + `@ConcurrencyLimit`), programmatic `BeanRegistrar`, **Spring Security 7** (Lambda DSL only, built-in MFA), **Spring Data 4** (AOT repositories, vector search), and `spring-boot-starter-opentelemetry`.
- **Spring Boot 4.1 (June 2026):** First-class Spring gRPC auto-configuration, HTTP client SSRF mitigation (`InetAddressFilter`), automatic Micrometer/OTel tracing propagation across `@Async`, and OTLP SSL Bundles.
- **Spring AI 2.0:** `ChatClient`, structured outputs, tool calling, RAG, and Micrometer token metrics on Spring Boot 4.

## Automated Verification Checklist
- 14 HTML files (`index.html`, 12 lessons, 1 Arcade) checked for valid HTML5 structure.
- 1 shared CSS theme (`01 — Core Lessons/spring-styles.css`) verified.
- 13 inline `<script>` blocks syntax-validated via Node `new Function()`.
- All relative `href` links resolved against disk (`0` broken links).
- 200 Interview Q&As (`1. SpringBootBasic.js` IDs `1..100`, `2. SpringBootAdvanced.js` IDs `101..200`) loaded via Node `require()`.
- Environment note: `java` / `mvn` / `gradle` are not installed on this Windows host; live Maven/Gradle test execution is transparently noted as unavailable locally.
