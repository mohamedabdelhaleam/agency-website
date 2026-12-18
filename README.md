# Code Line — Agency Website

A bilingual (Arabic / English) one-page website for Code Line, built to the layout of the
"Agency Website" Dribbble shot (black / white / red on a warm grey canvas, oversized
condensed type, grid-lined hero).

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8080
```

## Structure

```
index.html            all sections, both languages inline
assets/css/style.css  design system, layout, responsive rules
assets/js/main.js     language switch, scroll reveals, counters, accordion, form
assets/fonts/         self-hosted Tajawal (AR) + Anton (display) + Inter (body)
assets/img/           project, about and banner images
```

## Languages

- Default is Arabic (`dir="rtl"`). The `AR / EN` button in the header switches language.
- The choice is stored in `localStorage` and written to the URL as `?lang=en` / `?lang=ar`,
  so a shared link opens in the language it was copied in.
- Arabic uses **Tajawal** (self-hosted woff2, weights 400/500/700/800/900). English display
  type uses Anton, body copy uses Inter.

## Notes for the owner

- Phone, email and location are real. The form opens the visitor's mail app (static site, no backend).
- Numbers in the stats and experts banner (21+, 4 years, 8 technologies, 3 countries, 6
  specializations) and the three review cards are placeholder marketing copy to confirm before publishing.
- Project cards are labelled with real project names; images are stock placeholders to be
  replaced with real screenshots.

## Logo
Final logo: Code Line "01 Interlock monogram" (interlocked C + L), Archivo SemiBold wordmark
outlined to paths, mono. Two lockups are used:

- header: `assets/img/logo/code-line-compact-ink.svg` (mark + wordmark, no descriptor), ink
  `#0B0F14` on the light `#D2CFC8` header, 26px high (kit minimum 20px)
- footer: `assets/img/logo/code-line-horizontal-white.svg` (adds the "SOFTWARE COMPANY"
  descriptor), white on the dark footer, 34px high (32px on mobile). The kit lists 44px as the
  minimum height for the horizontal lockup, where the descriptor stays readable.

Both are painted from one place: `assets/js/logo.js`. The map at the top of that file holds the
markup for each slot (`header`, `footer`), so a change there updates both. Colour is baked into
the SVG files; size comes from CSS (`.logo img`, `.logo-lg img`).

The rest of the kit is kept in `assets/img/logo/` (icon, vertical, compact-white,
horizontal-ink, currentColor, block) for print, social and app use.

Favicons at the site root, from the kit: `favicon.svg`, `favicon.ico` (16+32+48),
`favicon-16.png`, `favicon-32.png`, `favicon-48.png`, `favicon-block-16/32/48.png` (white mark
on an ink block, linked for dark tab bars), `apple-touch-icon-180.png`, `icon-512.png`. Linked
in `<head>`.
