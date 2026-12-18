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
Final logo: Code Line "Negative C" mono mark, white on ink `#0B0F14`, from the brand kit
(Clash Display SemiBold wordmark, negative-space C mark).

The header and footer both render from one place: `assets/js/logo.js` (the `LOGO` value at
the top). It holds the inline `currentColor` SVG, so the colour comes from CSS:

    .logo     { color: #0B0F14 }   /* header, light #D2CFC8 background */
    .logo-lg  { color: #FFFFFF }   /* footer, dark ink background */

Size is set in CSS (`.logo svg { height: 26px }`, footer 34px / 32px on mobile). To swap the
logo, replace the `LOGO` value with any markup, e.g.
`'<img src="assets/img/logo/code-line-horizontal-ink.svg" alt="" height="26">'`.

Unused variants from the kit are kept in `assets/img/logo/` (ink, white, currentColor).

Favicons at the site root, from the kit: `favicon.svg`, `favicon.ico` (16+32+48),
`favicon-16.png`, `favicon-32.png`, `favicon-48.png`, `apple-touch-icon-180.png`,
`icon-512.png`. Linked in `<head>`.
