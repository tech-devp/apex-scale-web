# Project memory

## Product intent & audience

- Brand: APEX SCALE (formerly APEX WEB). Web agency/portfolio-style site (mountain logo mark as favicon, no text in logo).
- Audience: modern web clients; tech-forward, professional positioning.

## Brand personality & voice

- Bold, modern, tech-forward. Type direction has shifted progressively: Cormorant Garamond → Inter + Space Grotesk → now Stardom (editorial/display) merged with Impact (bold display) — leaning high-impact and striking over classic/elegant.

## Visual design & UX direction

- Typography: Stardom for editorial headings; Impact for bold display text, including the APEX SCALE wordmark and main hero headline.
- Hero: uploaded laptop/workspace photo used as full-bleed background image on the starting page, with an overlay above it to keep content readable on desktop and mobile.
- Care needed: stylesheet contains older responsive overrides that can undo new typography/background rules; new visual rules were given protection against them — preserve that when editing styles.

## Decisions, constraints & rationale

- Brand rename APEX WEB → APEX SCALE applied across titles, text, logo wordmark; favicon intentionally unchanged (mountain mark only).
- Font stack now Stardom + Impact, replacing Space Grotesk + Inter (which itself replaced Inter + Cormorant Garamond).
- Prior tuned heading letter-spacing was for Space Grotesk; re-verify spacing for Stardom/Impact when adjusting headings.
- Project has a test suite (~16 tests) plus type-check and production build verification; type-check command was added as part of recent work.
- Live browser preview unavailable in this environment; rely on code inspection and build/test verification.

## Open questions & assumptions

- Exact product scope (agency landing page vs. full site) not yet confirmed.
- Whether meta descriptions, OG tags, or contact copy still mention the old brand name — verify on next pass.
- Whether Stardom is a locally bundled asset or CDN font — confirm licensing/loading strategy.
- Older responsive style overrides may still conflict with new rules elsewhere; audit on next styling pass.