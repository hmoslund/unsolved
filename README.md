# Unsolved — Cold Case Paper-Based Detective Games

A multi-language, single-page website promoting paper-based cold case detective games.
Mysterious 1960s gumshoe / Indiana Jones vibe with a photo-grown, greyish colour palette.
Fully responsive — works on mobile and desktop.

## Live

Open `index.html` in any browser. No build step, no framework — pure HTML/CSS/JS.

## Structure

```
unsolved/
├── index.html              # Single-page site
├── css/style.css           # All styles (CSS variables, responsive)
├── js/i18n.js              # Translations (EN, DA, DE, FR, ES) + language switcher
├── js/main.js              # Game data, rendering, case modal, mock checkout
├── assets/images/          # SVG case photos & map graphics
├── assets/fonts/           # (optional) local fonts
└── README.md
```

## Languages (5)

English (default), Danish, German, French, Spanish.

- Language selector in the header
- Choice saved to `localStorage` and restored on reload
- All strings keyed via `data-i18n` attributes

## Games (5)

| Case | Setting | Price |
|------|---------|-------|
| The Velvet Room Murders | 1960s Copenhagen jazz club | $29 |
| The Cairo Antiquities Affair | Artifact hunt, Cairo | $34 |
| The Brighton Pier Paradox | British seaside, 1963 | $27 |
| The Alpine Chalet Cipher | Locked-room, Alps 1961 | $32 |
| The Harbor Lights Conspiracy | Dockside smuggling, Pier 9 | $31 |

Each case card shows: player count, play time, story, contents, price, and a "Purchase case file" button that opens a case-file modal.

## Purchase flow (demo)

Clicking "Purchase case file" opens a checkout confirmation modal. **This is a demo checkout — no real payment is processed.** To connect a real payment provider (Stripe, PayPal, etc.), wire it up in `js/main.js` inside the `modalBuyBtn` click handler.

## Editing content

- **Games**: edit the `games` array in `js/main.js` (title, story, contents, price, players, time).
- **Translations**: edit `js/i18n.js` — add or modify keys per language.
- **Colours**: edit CSS custom properties at the top of `css/style.css` (`--bg`, `--surface`, `--accent`, etc.).
- **Assets**: replace `assets/images/case-photo.svg` and `map-snippet.svg` with real case photos.

## Deployment (GitHub Pages)

This repo is configured to deploy to GitHub Pages. Push to the default branch and enable Pages in repo settings, or push the `feature/unsolved` branch and configure the source accordingly.

```
git add .
git commit -m "Add Unsolved cold case games website"
git push origin feature/unsolved
```

## Accessibility

- Semantic HTML5 landmarks (`header`, `nav`, `main`, `footer`, `section`)
- `aria-label` on buttons, nav toggle, language select
- `aria-expanded` on mobile menu toggle
- Focus-visible styles on interactive elements
- Reduced-motion friendly (no forced animations)

## Theme notes

- Background: warm photo-grown off-white (`#f4efe9`)
- Cards: greyish surface (`#e7e0d8`)
- Text: charcoal (`#3b3b3b`)
- Accent: rust/red (`#a63d29`) — used for red strings, CTAs, stamps
- Headings: `Special Elite` (typewriter/detective feel); Body: `Source Sans Pro`