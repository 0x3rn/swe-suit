# AUDIT — `02 — Backend / 13 — ASP.NET Core`

## Official Documentation Verification Scope
Cross-checked against official Microsoft Learn (`learn.microsoft.com`) documentation:
- **ASP.NET Core 10 (.NET 10 LTS — Nov 2025):** Built-in Minimal API Validation (`builder.Services.AddValidation()`), OpenAPI 3.1 + YAML serving, first-class Server-Sent Events (`TypedResults.ServerSentEvents`), ASP.NET Core Identity Passkeys (WebAuthn/FIDO2), `HybridCache`, Output Caching, Rate Limiting, `IExceptionHandler` + RFC 9457 `ProblemDetails`, and Native AOT Minimal APIs (`WebApplication.CreateSlimBuilder`).
- **ASP.NET Core 11 (.NET 11 — Nov 2026):** Native Asynchronous Validation (`AsyncValidationAttribute` / `IsValidAsync`) in DataAnnotations for Minimal APIs & Blazor, OpenAPI 3.2 default, SignalR live authentication credential refresh (without reconnects), Kestrel parser/throughput optimizations, and automated Fetch Metadata CSRF defenses.

## Automated Verification Checklist
- 14 HTML files (`index.html`, 12 lessons, 1 Arcade) checked for valid HTML5 structure.
- 1 shared CSS theme (`01 — Core Lessons/aspnet-styles.css`) verified.
- 13 inline `<script>` blocks syntax-validated via Node `new Function()`.
- All relative `href` links resolved against disk (`0` broken links).
- 200 Interview Q&As (`1. AspNetCoreBasic.js` IDs `1..100`, `2. AspNetCoreAdvanced.js` IDs `101..200`) loaded via Node `require()`.
- Environment note: No .NET SDK is installed locally on this Windows host, so live `dotnet test` execution was not run.
