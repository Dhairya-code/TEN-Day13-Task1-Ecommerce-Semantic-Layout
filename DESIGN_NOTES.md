# Design Notes & Trade-offs — Day 13 Task 1

- **Windowed Rendering Trade-off:** Rendering all 5,000 DOM nodes at once degrades layout/paint performance. Keeping 5,000 records in memory and rendering 24-item pages via `paginateProducts()` keeps DOM paint under a few milliseconds.
- **Security:** `server.js` normalizes paths and sets `X-Content-Type-Options: nosniff` and `X-Frame-Options: DENY`; no hardcoded secrets.
