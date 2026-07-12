# Stefanos Koutsardakis — portfolio preview brief

Tier-1 GitHub Pages preview for a Greek film producer (40s, Athens-based, Chaotic Good Productions).

## Constraints (apply to all 3 versions)
- Pure static: **HTML + CSS + JS only**. No build step, no frameworks.
- **EN only**. No language toggle.
- **Mobile-first**. Must look great on 360px width up through 1920px.
- `<meta name="robots" content="noindex, nofollow">` in every HTML file (preview disclaimer).
- Include a neutral company footer with the legal imprint (company details); no "prepared by" credit.
- **Contact form** required — placeholder visual (no real submit). Must have:
  - Name, email, message inputs
  - Submit button
  - Also a plain `mailto:contact@chaoticgood.gr` fallback link
  - On submit: show a thank-you state client-side only (no POST).
- Use the 6 poster JPEGs in `../shared/posters/` (patty.jpg, glass-onion.jpg, lost-daughter.jpg, beckett.jpg, digger.jpg, before-midnight.jpg). For "Χρυσά Βαστά (2024)" there is no poster — use a typographic card.
- Data source: `../shared/data.json` (read it, but bake values into HTML at write-time — no fetch at runtime).

## Content (ground truth)
- See `data.json`.
- Selected filmography: 7 films 2013→2025.
- Credits are real — do NOT invent. If unsure, omit.

## Best practices (research)
- Dark cinematic palette works; bold display type; quality over quantity.
- One-liner context per film (goal/constraint/what solved) — signals production thinking.
- Showreel-first or film-grid-first; for this version we skip showreel (no asset yet) — film grid leads.
- Testimonials/collaborator logos build trust; we list collaborators by name.
- Lighthouse ≥ 90 across the board; no heavy JS.

## The three versions
Each version is its own folder with `index.html`, `styles.css`, and optional `main.js`. Self-contained.

- **/noir/** — Blade Runner / Matrix. Deep blacks, electric teal + magenta accents, condensed display type, monospace for credits, light-bleed hover cursor. Chaotic (disruption) × Good (precision).
- **/editorial/** — Dune / coffee-table monograph. Warm sand + charcoal, large serif display (Playfair/Bodoni feel via Google Fonts), single-column editorial scroll, big film tiles with crop focus.
- **/flagship/** — Terminator / technical. Split-screen: sticky left column (identity + bio + contact), scrolling right column with 2013→2025 timeline and hover case-study expand. Monospace HUD labels, subtle terminal hints.

## Layout modules that every version needs
1. Hero — name, tagline, location.
2. About — long bio + journey/timeline.
3. Selected work — 7 films with poster + title + year + director + role + note.
4. Collaborators — name list.
5. Contact — form + mailto + IMDb/LinkedIn/Instagram links.
6. Footer — disclaimer.

## Do NOT
- Use emojis.
- Pretend credits he does not have. If something is uncertain, drop it.
- Hotlink images. Always reference `../shared/posters/*.jpg` relative paths.
- Add analytics, tracking scripts, or third-party embeds.
- Use heavy JS libraries (no React/Vue/jQuery). Vanilla only.
