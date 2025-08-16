# CFI One‑Page Site

Single‑page marketing & information site for an FAA Certified Flight Instructor built with:

- React 19 + Vite 7
- Tailwind CSS v4 (via `@tailwindcss/vite` plugin)
- React Fast Refresh (HMR)

The primary page component is `src/CFISite.jsx` (sections: Hero, First Steps, Programs, Pricing, Testimonials, FAQ, Contact, Footer).

## Quick Start

```bash
pnpm install # or npm install / yarn install
pnpm dev     # (uses vite dev server)
```

If you changed the `vite.config.js` server port (currently 5199 in this repo) open:

http://localhost:5199/

To revert to the default 5173 remove the `server.port` entry in `vite.config.js`.

## Scripts

| Script | Description |
| ------ | ----------- |
| `dev` | Start Vite dev server with HMR |
| `build` | Production build to `dist/` |
| `preview` | Preview the production build locally |
| `lint` | Run ESLint over source |

Run with npm/yarn/pnpm, e.g. `npm run build`.

## Editing Content

Most copy lives in `CFISite.jsx` inside the `PROFILE` object and the arrays for steps, programs, pricing, testimonials, FAQ.

Change hero text, pricing, or contact details directly there; Hot Module Replacement will update the browser without a full reload (ensure dev server is running from the project directory).

## Tailwind Notes (v4)

Tailwind is loaded by `@import "tailwindcss";` in `src/index.css`.
No `tailwind.config.js` is required for core usage. Create one if you need custom theme extensions:

```bash
npx tailwindcss init --full
```

Keep utilities as literal class strings (avoid dynamic concatenation of utility prefixes) so the JIT can detect them.

## Deployment

Build once, deploy the static `dist/` folder to any static host.

```bash
npm run build
# dist/ now contains production assets
```

### Vercel
1. Import repo in Vercel.
2. Framework preset: Vite.
3. Build Command: `npm run build`
4. Output Directory: `dist`

### Netlify
1. New Site → Import repository.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. (Optional) Add `_headers` for caching.

### GitHub Pages
Option A (Static): push `dist/` to `gh-pages` branch.

```bash
npm run build
git subtree push --prefix dist origin gh-pages
```

Or use an action (e.g. `peaceiris/actions-gh-pages`). Set `build` as above.

### Cloudflare Pages
1. Create project → Connect repo.
2. Build command: `npm run build`
3. Output directory: `dist`

## Environment / Customizations

No runtime secrets needed; contact form uses a `mailto:` link. If you add a real form backend, configure environment variables during the build and call an API endpoint.

## Performance Tips

- Keep images in `public/` so they’re served statically.
- Use modern formats (WebP / AVIF) for hero images if added later.
- Run `npm run build` locally and inspect bundle sizes (Vite prints sizes).

## Troubleshooting HMR

If edits don’t show:
1. Ensure dev server is running inside the project directory.
2. Hit the correct port (5199) if configured.
3. Hard reload + check for `/@vite/client` script in page source.
4. Disable interfering browser extensions.
5. Use `npm run dev -- --force` to invalidate cache.

## License

Private / personal project. Add a LICENSE file if you plan to open source.

---
Feel free to extend: split sections into separate components, add analytics, or wire a real form endpoint.
