# Project memory

## Product intent & audience

- Brand: APEX SCALE (formerly APEX WEB). Web agency/portfolio site (mountain mark favicon, no text in logo).
- Audience: modern web clients; tech-forward, professional positioning.
- Publishing target: GitHub Pages (static hosting) — drove the conversion to a plain HTML/CSS/JS version.

## Brand personality & voice

- Bold, modern, tech-forward. Typography evolved Cormorant Garamond → Inter + Space Grotesk → Stardom (editorial) + Impact (bold display); leaning high-impact over classic/elegant.

## Visual design & UX direction

- Typography: Stardom for editorial headings; Impact for bold display text (APEX SCALE wordmark, hero headline).
- Hero: full-bleed uploaded workspace photo with dark overlay for readability on desktop and mobile.
- Signature components: macOS frosted-glass navbar, glass mobile menu and popups, 3D hover effects, scroll-reveal animations.
- Older responsive stylesheet overrides can undo new typography/background rules; new rules carry protection — preserve it when editing styles.

## Decisions, constraints & rationale

- Static conversion: full plain HTML/CSS/JS copy of the site now lives in `docs/` (GitHub Pages default folder): `index.html`, `catalogue.html`, `templates.html`, `reviews.html`, `css/styles.css`, `js/main.js`, `assets/` (workspace photo, wordmark, favicon).
- Original React (Vite + TanStack) source kept untouched as backup; user may delete later. Prior TanStack build couldn't run on GitHub Pages — that motivated the static version.
- `js/main.js` handles: mobile menu (incl. keeping hidden menu hidden via `hidden` attribute), About popup, design-concept popup, project/template detail popups, live category filter + search synced to URL, both forms.
- Forms submit to the user's existing Formspree endpoints with validation, honeypot, success/error messages, thank-you popup with rating question.
- Reviews page shows an intentional "first reviews on the way" empty state (no real testimonials yet).
- Featured projects on home page are populated by JS; verified markup balance, JS syntax, and that all internal links/assets resolve.
- Brand rename APEX WEB → APEX SCALE applied across titles, text, wordmark; favicon intentionally unchanged.
- Prior heading letter-spacing was tuned for Space Grotesk; re-verify for Stardom/Impact.
- Project has a test suite (~16 tests), type-check, and production build verification (React source). Live browser preview unavailable; rely on code inspection and build/test checks.

## Open questions & assumptions

- Exact product scope (landing page vs. full site) not yet confirmed.
- Whether meta descriptions, OG tags, or contact copy still mention the old brand name — verify.
- Whether Stardom is locally bundled or CDN-loaded — confirm licensing/loading strategy.
- Older responsive overrides may conflict with new rules elsewhere; audit on next styling pass.
- User hasn't yet published `docs/` or pointed GitHub Pages at it; original React folder kept until they confirm.