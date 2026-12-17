# Day 13 · Task 1 — E-commerce Product Catalogue (Semantic Layouts & Styling)

Production-ready **NovaCart Storefront** handling **5,000 product records** with semantic HTML5, CSS Flexbox, CSS Grid, and windowed pagination.

## Run in One Command
```bash
npm start
```
Then open `http://localhost:3013`.

## Measured 5,000-Record Performance
- **Test Suite (`npm test`, 2 tests):** `3,083.54 ms`
- **5,000-Record Generation + Page 1 Slice:** `7.30 ms`

## Trade-offs & Security
- **Trade-off:** Windowed 24-item pagination avoids rendering 5,000 DOM nodes simultaneously.
- **Security:** `server.js` normalizes paths and sets `X-Content-Type-Options: nosniff` and `X-Frame-Options: DENY`.
