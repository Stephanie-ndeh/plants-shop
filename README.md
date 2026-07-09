# Understory Rarities — Rare Plant Shop (Frontend)

A structural clone of a plant-shop e-commerce experience (nav, shop grid, product detail, cart,
checkout) built with Vue 3, TypeScript, Tailwind CSS v4, Vue Router, Pinia and vue-i18n. Frontend
only for now — all product/cart/order data is mocked locally in `src/data/` and `src/services/`,
designed so the `services/` layer can later be swapped for real HTTP calls without touching any
page or component.

Architecture conventions are adapted from the `thia-skincare` reference project (Nuxt 3 monorepo),
translated to a plain Vite SPA — see `../thia-skincare` for the source of the patterns.

## Getting started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — start the Vite dev server
- `npm run build` — typecheck then build for production
- `npm run preview` — preview the production build
- `npm run typecheck` — run `vue-tsc --noEmit`
- `npm run lint` / `npm run lint:fix` — ESLint
- `npm run format` — Prettier

## Structure

See `src/` — `router/`, `layouts/`, `pages/`, `components/{ui,layout,home,product,cart,checkout,review}/`,
`composables/`, `stores/`, `services/`, `data/`, `types/`, `utils/`, `locales/`, `assets/`.

## Status

Frontend-only build. No backend, no real payment processing — the checkout flow is fully simulated
and clearly labeled as such in the UI.
