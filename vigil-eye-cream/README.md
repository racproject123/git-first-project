# Vigil — Eye Cream Storefront

A React + Vite storefront for a fictional eye-cream brand, "Vigil" —
built for people who don't get enough sleep. Includes animations
(Framer Motion), a mocked login/signup flow, a protected account page,
and SEO groundwork (per-route meta tags, JSON-LD, sitemap, robots.txt).

## Run it in VS Code

1. Install [Node.js](https://nodejs.org) 18+ if you don't have it.
2. Open this folder in VS Code.
3. Open a terminal (`` Ctrl+` ``) and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the printed local URL (usually `http://localhost:5173`).

Other scripts:
- `npm run build` — production build into `dist/`
- `npm run preview` — preview the production build locally

## Project structure

```
src/
  components/       Navbar, Footer, SEO, StarField, ProtectedRoute,
                     and the Home page sections (Hero, ProblemSection,
                     RitualSteps, Ingredients, Testimonials, PricingCTA)
  context/
    AuthContext.jsx  Mocked auth (localStorage-backed) — see notes below
  data/
    product.js       All product copy/content in one place
  pages/
    Home.jsx, Product.jsx, Login.jsx, Signup.jsx, Account.jsx, NotFound.jsx
  styles/            Page-specific CSS
  index.css          Design tokens (colors, type, spacing) + shared UI
public/
  robots.txt, sitemap.xml, favicon.svg
```

## Wiring up real login/signup

`src/context/AuthContext.jsx` currently fakes authentication so the whole
app runs without a backend. To connect a real API:

```js
async function login({ email, password }) {
  const res = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  if (!res.ok) throw new Error('Invalid email or password.')
  const user = await res.json()
  setUser(user)
  localStorage.setItem('vigil_user', JSON.stringify(user))
  return user
}
```
Do the same for `signup`. Everything else (routing, the protected
`/account` page, form validation, error states) already works as-is.

## SEO checklist covered here

- Per-route `<title>`, meta description, canonical URL (`src/components/SEO.jsx`)
- Open Graph + Twitter card tags per route
- JSON-LD structured data: `Organization` on the homepage, `Product` (with
  `AggregateRating`/`Offer`) on the product page
- Semantic HTML (`<header>`, `<main>`, `<nav>`, `<footer>`, one `<h1>` per page)
- `robots.txt` and `sitemap.xml` in `public/`
- `noindex` on auth/account pages (nothing to rank there)
- Descriptive `alt`/`aria-label` text on decorative and informative SVGs

Before going live: replace `https://www.vigilskincare.com` in
`index.html`, `SEO.jsx`, `robots.txt`, and `sitemap.xml` with your real
domain, and add a real `og-image.jpg` (1200×630) to `public/`.

## Notes

- Motion respects `prefers-reduced-motion` (see `src/index.css`).
- Colors, fonts, and spacing are defined once as CSS variables in
  `src/index.css` — change the palette there and it cascades everywhere.
- This is client-rendered (no SSR), which is fine for Lighthouse/SEO at
  this scale, but if you need pages indexed the moment they're deployed,
  consider migrating to Next.js/Remix later — the component structure
  will carry over directly.
