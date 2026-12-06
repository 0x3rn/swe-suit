# AUDIT — `02 — Backend / 12 — C#`

## Official Documentation Verification Scope
Cross-checked against official Microsoft Learn (`learn.microsoft.com`) documentation:
- **C# 12 (.NET 8 LTS):** Primary constructors, collection expressions, `FrozenDictionary`/`FrozenSet`, `TimeProvider`.
- **C# 13 (.NET 9):** `System.Threading.Lock`, `params ReadOnlySpan<T>`, `allows ref struct`, `partial` properties, DATAS GC default.
- **C# 14 (.NET 10 LTS — Nov 2025):** Extension Members (`extension<T>(receiver)` — extension properties, static members, operators), contextual `field` keyword, Null-Conditional Assignment (`obj?.Prop = expr;`), first-class `Span<T>`/`ReadOnlySpan<T>` conversions, `.NET 10` File-Based Apps (`dotnet run app.cs` with `#:package`/`#:sdk` directives, Native AOT default).
- **C# 15 (.NET 11 — Nov 2026):** First-class **Union Types** (`public union Pet(Cat, Dog, Bird);`), **Closed Hierarchies**, Extension Indexers, Collection Expression Arguments, Labeled `break`/`continue`, **.NET 11 Runtime Async**, and Native AOT shared dispatch helpers.

## Automated Verification Checklist
- 14 HTML files (`index.html`, 12 lessons, 1 Arcade) checked for valid HTML5 structure.
- 1 shared CSS theme (`01 — Core Lessons/csharp-styles.css`) verified.
- 13 inline `<script>` blocks syntax-validated via Node `new Function()`.
- All relative `href` links resolved against disk (`0` broken links).
- 200 Interview Q&As (`1. CSharpBasic.js` IDs `1..100`, `2. CSharpAdvanced.js` IDs `101..200`) loaded via Node `require()`.
- Environment note: No .NET SDK is installed locally on this Windows host (`dotnet --version` reported `No .NET SDKs were found`), so live `dotnet build`/`dotnet test` was not run.
