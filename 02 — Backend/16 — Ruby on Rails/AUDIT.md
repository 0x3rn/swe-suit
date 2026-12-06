# Audit & Verification Log — `16 — Ruby on Rails`

## Official Documentation Cross-Checked

All curriculum concepts, APIs, and release notes in this module were cross-checked directly against official Ruby on Rails documentation (`rubyonrails.org`, `guides.rubyonrails.org`, and `edgeguides.rubyonrails.org`):

1. **Rails 8.0 ("No PaaS Required"):**
   - **Kamal 2 & Kamal Proxy:** Zero-downtime Docker deploys to any Linux VM, automatic Let's Encrypt TLS, multi-app single-server routing, 1Password/Bitwarden secret integration.
   - **Thruster:** HTTP/2 proxy in front of Puma with gzip/Brotli compression, asset caching, and `X-Sendfile` acceleration.
   - **Solid Trifecta:** `Solid Queue` (DB-backed Active Job + Mission Control: Jobs), `Solid Cache` (disk/DB-backed `Rails.cache`), `Solid Cable` (DB-backed Action Cable) — eliminating mandatory Redis in default deployments.
   - **Propshaft:** Default asset pipeline replacing Sprockets.
   - **Authentication Generator:** `bin/rails generate authentication` generating `User`, `Session`, `Current`, `SessionsController`, `PasswordsController`, and `Authentication` concern.
   - **`params.expect`:** Safer, shape-enforcing successor to `params.require(...).permit(...)`.
   - **Native `rate_limit`:** Built into Action Controller (`rate_limit to: 10, within: 3.minutes, only: :create`).
   - **Active Record Foundations:** `normalizes`, `generates_token_for`, `strict_loading`, `encrypts` (deterministic vs non-deterministic), composite primary keys, Hotwire Turbo 8 DOM morphing (`broadcasts_refreshes`).
2. **Rails 8.1:**
   - **Active Job Continuations (`ActiveJob::Continuable`):** Step-based resumable jobs (`step :process do |step| ... step.advance! from: record.id`) built to survive Kamal's 30-second deploy shutdown grace period cleanly.
   - **Structured Event Reporting (`Rails.event`):** Typed machine-readable telemetry via `Rails.event.notify("user.signup", ...)`.
   - **Local CI:** `config/ci.rb` DSL and `bin/rails ci` execution.
   - **Native Markdown Rendering:** Built-in Markdown view rendering without external wrapper gems.
3. **Rails 8.2:**
   - **`Rails.app` Shorthand:** `Rails.app`, `Rails.app.revision` (auto-reads `REVISION` or Git SHA), `Rails.app.creds.require` / `.option`.
   - **Schema-Enforced JSON:** `has_json` and `has_delegated_json` with type casting and defaults.
   - **Argon2 Password Hashing:** `has_secure_password algorithm: :argon2` + `ActiveModel::SecurePassword.register_algorithm`.
   - **Active Storage:** Pre-validation attachment analysis (`analyze: :immediately | :later | :lazily`) and immediate variant processing (`process: :immediately`).
   - **Active Job Transactions:** `config.active_job.enqueue_after_transaction_commit = true` enabled by default for new apps.

## Automated Verification Checklist

- [x] All 14 HTML files (`index.html`, 12 Core Lessons, Interactive Arcade) validated for well-formed `<!DOCTYPE html>` and `</html>` structure.
- [x] Shared stylesheet `01 — Core Lessons/rails-styles.css` verified present and linked across all pages.
- [x] All 13 inline `<script>` blocks syntax-checked via Node `new Function(...)`.
- [x] All relative `<a|link href="...">` links verified to resolve on disk with `0` broken links.
- [x] All 200 Interview Q&As (`1. RailsBasic.js` `id: 1..100` and `2. RailsAdvanced.js` `id: 101..200`) loaded cleanly via Node `require()`.

## Local Runtime Note

The local Windows host does not have `ruby` or `rails` installed, so live `bin/rails test` / `bin/rails runner` execution was not performed. All Rails syntax, signatures, and behavioral semantics were verified against official `rubyonrails.org` documentation, and all browser labs, scripts, links, and Q&A modules were verified via Node.
