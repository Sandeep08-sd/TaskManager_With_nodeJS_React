# Security Checklist

Security is not a phase at the end. Each item is tagged with the phase where you'll implement it.
The reference list is the **OWASP Top 10** (owasp.org/Top10), so read it once now.

## Frontend (React)
- [ ] **XSS:** React escapes values in `{}` for you. Never use `dangerouslySetInnerHTML` with
      user content. If you render rich text (descriptions), sanitize it with DOMPurify. *(P4)*
- [ ] **Never store secrets in frontend code.** Everything in the JS bundle is public,
      `VITE_*` env vars included. *(P3)*
- [ ] Prefer **httpOnly, Secure, SameSite cookies** for auth tokens over `localStorage`,
      because JavaScript (and therefore XSS) can read localStorage. *(P7)*
- [ ] Hiding a button in the UI is **not** security. The API must enforce permissions. *(P7)*

## API (Node/Express)
- [ ] **Validate every input** (body, params, query) with Zod. Reject unknown fields. *(P5)*
- [ ] **Authorization on every endpoint:** check "is this user a member of this project?",
      not just "is the user logged in?". Missing checks here (Broken Access Control) are OWASP #1. *(P7)*
- [ ] `helmet` for security headers, strict **CORS** (allow-list your frontend origin). *(P5)*
- [ ] **Rate limiting** on login and register to stop brute-force attacks. *(P7)*
- [ ] Don't leak stack traces or SQL errors to clients. Log details, return generic messages. *(P5)*
- [ ] Limit request body size. *(P5)*

## Authentication
- [ ] Hash passwords with **argon2id** or **bcrypt**. Never MD5/SHA, never reversible encryption. *(P7)*
- [ ] Short-lived access tokens + refresh tokens with rotation, or server sessions. *(P7)*
- [ ] Use the same error for "user not found" and "wrong password" so attackers can't tell
      which accounts exist. *(P7)*

## Database (PostgreSQL)
- [ ] **Parameterized queries only** (`WHERE id = $1`). Never build SQL by concatenating
      strings, because that allows SQL injection. *(P6)*
- [ ] The app connects with a **least-privilege DB user**, not `postgres` superuser. *(P6)*
- [ ] DB not reachable from the public internet. TLS for connections. *(P8)*
- [ ] Automated backups, and **test restoring them**. *(P8)*

## Secrets & supply chain
- [ ] Secrets only in env vars / a secret manager. `.env` is gitignored. *(already done)*
- [ ] Commit `package-lock.json`, use `npm ci` in CI, run `npm audit`, enable Dependabot. *(P8)*
- [ ] Be skeptical of new dependencies (check typosquatting, maintainers, install scripts). *(always)*

## Infrastructure
- [ ] HTTPS everywhere (HSTS). *(P8)*
- [ ] Containers run as a non-root user. *(P8)*
- [ ] Log security events (logins, permission denials) but **never log passwords or tokens**. *(P8)*
