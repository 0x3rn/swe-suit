# 16 — Modern Ruby on Rails (Rails 8.0 · 8.1 & 8.2)

A complete, plain-English, zero-setup production learning hub covering **Ruby on Rails 8.0, 8.1, and 8.2** — built and cross-checked directly against official `rubyonrails.org` and `guides.rubyonrails.org` release notes and guides.

## How to Use This Module

1. Open `index.html` in any browser (no server, no Ruby installation, and no build step required).
2. Read the **12 Core Lessons** in `01 — Core Lessons/` in order. Every lesson includes plain-English explanations, real-world analogies, production code patterns, anti-pattern warnings, and an interactive browser lab.
3. Practice in `02 — Practice & Challenges/interactive-rails-challenges.html` (20-question quiz, 10-level production bug hunt, and a live Rails 8 code generator).
4. Review all **200 Interview Q&As** in `03 — Interview Prep/`:
   - `1. RailsBasic.js` — Q1 to Q100 (Foundations, MVC, Active Record, Hotwire, Solid Trifecta)
   - `2. RailsAdvanced.js` — Q101 to Q200 (Locking, N+1 Internals, Active Job Continuations, Active Record Encryption, Kamal 2, Scaling & Security)

## What Makes Modern Rails 8.0–8.2 Different?

| Era | Classic Rails 6/7 Stack | Modern Rails 8.0 / 8.1 / 8.2 Stack |
|---|---|---|
| **Deployment** | Heroku / PaaS or custom Kubernetes | **Kamal 2** + **Kamal Proxy** (auto Let's Encrypt SSL, zero-downtime deploy on any VM) |
| **App Server Proxy** | Separate Nginx reverse proxy | **Thruster** HTTP/2 proxy in front of Puma (compression, asset cache, X-Sendfile) |
| **Background Jobs** | Redis + Sidekiq | **Solid Queue** (DB-backed) + **Active Job Continuations (8.1)** + Mission Control: Jobs |
| **Caching & WebSockets** | Redis / Memcached + Redis Action Cable | **Solid Cache** (disk/DB-backed) + **Solid Cable** (DB-backed) |
| **Assets** | Sprockets / Webpacker | **Propshaft** + Import Maps (or esbuild/Tailwind CLI) |
| **Authentication** | External black-box gems (Devise) | Built-in `bin/rails generate authentication` + **Argon2 (8.2)** + `generates_token_for` |
| **Params & Abuse Protection** | `params.require().permit()` + `rack-attack` | Strict **`params.expect`** + native **`rate_limit`** |
| **Observability & CI** | Unstructured logs + external CI only | **`Rails.event`** structured reporting (8.1) + **`config/ci.rb` / `bin/rails ci`** (8.1) + **`Rails.app.creds` / `.revision`** (8.2) |

## Structure

- `index.html` — Module landing hub
- `README.md` — Module overview and quick reference
- `AUDIT.md` — Official documentation sources and automated verification record
- `01 — Core Lessons/` — Shared `rails-styles.css` + 12 interactive lessons
- `02 — Practice & Challenges/` — Offline interactive Rails Arcade
- `03 — Interview Prep/` — `1. RailsBasic.js` (100 Q&As) & `2. RailsAdvanced.js` (100 Q&As)
