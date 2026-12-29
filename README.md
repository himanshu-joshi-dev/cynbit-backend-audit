# Cynbit Backend Technical Audit

Passive backend and HTTP-layer analysis of `https://cynbit.in`, completed for the **Cynbit Backend Developer Intern** technical assessment.

> **Testing Scope:** 100% passive, authorized observation via Chrome DevTools (`Elements` & `Network` tabs). No active probing, fuzzing, load testing, or unauthorized access was performed.

## Key Findings Summary
| ID | Finding | Severity |
| :--- | :--- | :--- |
| SEC-01 | Missing `CSP`, `HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` | Medium |
| SEC-02 | `Server: nginx/1.24.0 (Ubuntu)` discloses server version & OS | Low |
| SEC-03 | `X-Powered-By: Next.js` discloses framework | Low |
| PERF-01 | `Cache-Control: s-maxage=31536000` (1 year) without `stale-while-revalidate` | Medium |
| API-01 | Duplicate `X-Nextjs-Prerender: 1` response header | Low |

## Repository Structure
- `docs/01-backend-audit-report.md` — Observed architecture, Next.js App Router/Nginx setup, and full header breakdown
- `docs/02-security-performance.md` — Categorized security, performance, and header hygiene findings
- `docs/03-recommended-improvements.md` — Actionable remediation plan
- `src/middleware/` — Reference Node.js/Express middleware (`securityHeaders.js`, `errorHandler.js`, `cacheControl.js`)