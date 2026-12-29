# Cynbit Backend Technical Audit Report

## 1. Scope & Methodology
- **Target:** `https://cynbit.in` (publicly accessible homepage and observable HTTP response headers)
- **Date:** December 29, 2026
- **Approach:** 100% passive inspection using Chrome DevTools (`Elements` and `Network` tabs). No active scanning, fuzzing, load testing, or unauthorized access attempts were performed.

## 2. Observed Architecture
- **Frontend / SSR Framework:** Next.js App Router (confirmed via `/_next/static/chunks/webpack-*.js`, `self.__next_f.push(...)` RSC hydration scripts, and `X-Powered-By: Next.js`).
- **Reverse Proxy / Web Server:** Nginx on Ubuntu (confirmed via `Server: nginx/1.24.0 (Ubuntu)`).
- **Caching Strategy:** Static/prerendered App Router caching with `X-Nextjs-Cache: HIT`, `X-Nextjs-Prerender: 1`, `X-Nextjs-Stale-Time: 300`, and an `Etag` header (`"n2vm05ciff289d"`).
- **Page Load Snapshot:** 49 requests, 27.2 kB transferred on the captured load.

## 3. Observed Document Response Headers (`GET /`)
| Header | Observed Value | Assessment |
| :--- | :--- | :--- |
| `Cache-Control` | `s-maxage=31536000` | Very long 1-year shared cache lifetime; no explicit browser `max-age` or `stale-while-revalidate` |
| `Connection` | `keep-alive` | Good (enables TCP connection reuse) |
| `Date` | `Tue, 29 Dec 2026 15:25:03 GMT` | Standard |
| `Etag` | `"n2vm05ciff289d"` | Good (supports conditional `304` revalidation) |
| `Server` | `nginx/1.24.0 (Ubuntu)` | Leaks web server version and OS |
| `Vary` | `rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch` | Good (prevents RSC cache poisoning/collisions) |
| `X-Nextjs-Cache` | `HIT` | Confirms prerendered cache hit |
| `X-Nextjs-Prerender` | `1` *(sent twice)* | Duplicate header emitted |
| `X-Nextjs-Stale-Time` | `300` | Client router cache stale time set to 5 minutes |
| `X-Powered-By` | `Next.js` | Leaks framework name |