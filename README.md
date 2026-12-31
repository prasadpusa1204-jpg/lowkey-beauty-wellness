# Lowkey — Next.js App Router

This project has been migrated from Vite + React Router to Next.js App Router.

## Run locally
1. Install Node.js 20.9 or later.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:3000.

## Production
- `npm run build`
- `npm start`

## Notes
- Existing page components, product data, Redux slices, styling, and image assets are retained.
- Reusable screen components live in `src/views`; keep Next.js route files in the root `app/` directory.
- Existing visual classes and page markup are preserved; only routing and application bootstrapping were changed.
- Client-side components are marked with `use client` because the storefront uses Redux and interactive state.
- Original `/src/assets/...` image paths are retained by mirroring `src/assets` into `public/src/assets`.
