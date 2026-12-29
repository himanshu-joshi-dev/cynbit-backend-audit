# Security & Performance Findings

| ID | Category | Finding | Severity | Evidence | Impact |
| :--- | :--- | :--- | :--- | :--- | :--- |
| SEC-01 | Security Headers | Missing `CSP`, `HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, and `Referrer-Policy` headers on `GET /` | Medium | Not present in `cynbit.in` Response Headers | Higher exposure to XSS, clickjacking, MIME-sniffing, and protocol downgrade risks |
| SEC-02 | Info Disclosure | Exposed `Server: nginx/1.24.0 (Ubuntu)` | Low | Document Response Headers | Helps attackers fingerprint exact server software, version, and OS for targeted CVEs |
| SEC-03 | Info Disclosure | Exposed `X-Powered-By: Next.js` | Low | Document Response Headers | Unnecessarily discloses backend/SSR framework |
| PERF-01 | Caching | Aggressive `Cache-Control: s-maxage=31536000` (1 year) without `stale-while-revalidate` | Medium | Document Response Headers | Risk of serving stale HTML after deployments unless cache invalidation is strictly automated |
| API-01 | Header Hygiene | Duplicate `X-Nextjs-Prerender: 1` header | Low | Appears twice in Response Headers | Minor wasted bytes and indicates redundant header injection between app and proxy |