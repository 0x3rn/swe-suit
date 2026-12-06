# 17 — Polyglot Backend Comparison & Capstone (Node/NestJS, Python, PHP/Laravel, Java/Spring Boot, C#/ASP.NET Core, Go & Ruby/Rails)

The culminating module of **`02 — Backend`** — tying together all **7 modern backend ecosystems** into a clear architectural decision framework, cross-stack standards (RFC 9457, OpenTelemetry / W3C Trace Context, OWASP API Security Top 10 2023), and a **runnable dual-runtime Polyglot Capstone** verified directly from the terminal.

## Module Structure

- `index.html` — Landing hub
- `README.md` — Module guide & runnable capstone instructions
- `AUDIT.md` — Official standards verified + full automated HTML/script/link/Q&A/live-server verification log
- `01 — Core Lessons/` — Shared `polyglot-styles.css` + 12 interactive lessons
- `02 — Practice & Challenges/interactive-polyglot-challenges.html` — 20-Q architect quiz, 10-level cross-stack bug hunt, and 7-Stack Code Translator
- `03 — Interview Prep/` — `1. PolyglotBasic.js` (Q1–100) and `2. PolyglotAdvanced.js` (Q101–200)
- `04 — Runnable Capstone/` — Zero-dependency dual-runtime **Ledger & Order API**:
  - `node-service/server.mjs` — Pure Node.js HTTP implementation
  - `python-service/server.py` — Pure Python standard-library HTTP implementation
  - `verify-polyglot-capstone.mjs` — Automated cross-runtime test runner that boots **both** servers on ephemeral localhost ports and asserts 100% identical behavior across 12 contract & security tests (24 total live HTTP assertions!)

## Running the Live Polyglot Capstone Locally

From this folder:

```powershell
node "04 — Runnable Capstone/verify-polyglot-capstone.mjs"
```

No `npm install`, no `pip install`, and no external database required — uses only Node.js and Python standard libraries (`http`, `crypto`, `http.server`, `hmac`, `hashlib`, `threading`).
