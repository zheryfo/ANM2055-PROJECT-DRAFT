# Charwe — Golden Hour

A character profile website for Charwe, an original 2D character by **Kelsey Hozheri**, with a Zimbabwe savannah theme. Built using basic HTML, CSS and JavaScript. No framework, package installation or build command is needed.

## Open the website

Open `index.html` directly in a current web browser. You can also use VS Code Live Server, or run this optional command from the project folder:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Where to edit

| File | Purpose |
| --- | --- |
| `index.html` | All page content: introduction, character, world, sketchbook and artist |
| `StyleSheet1.css` | Colours, typography, landscape styling and responsive layouts |
| `script.js` | Opens and closes the original artwork viewer |
| `images/charwe-character-sheet.png` | User-supplied character sheet, converted from TIFF to PNG for browsers |

The page and navigation work without JavaScript. Without the artwork dialog enhancement, the artwork links open the original PNG directly. The viewer supports the close button, Escape, outside-click dismissal and restoring keyboard focus to the link that opened it.

## Artwork and appearance

The character artwork and credit belong to Kelsey Hozheri. The site uses the supplied sheet, rather than the repository’s earlier images. CSS frames the colour drawing while keeping the complete original sheet available in the sketchbook. The savannah scenery uses decorative SVG shapes in the HTML, styled in the stylesheet.

Google Fonts supplies DM Sans, DM Serif Display and Space Grotesk when online; system fonts are used when that service is unavailable. Edit the CSS variables near the top of `StyleSheet1.css` to change the palette.

The old `anm2055 final draft.html`, `Charwe description.html`, `Chipo description.html` and `about.html` entry paths lead to the relevant sections of the new home page. Earlier unused repository images are kept for reference.

## Checks performed

- JavaScript syntax check with `node --check script.js`.
- Local file links, section anchors and unique HTML/SVG IDs checked.
- Browser review of desktop, phone and tablet layouts.
- Artwork viewer opening, keyboard dismissal and focus return checked.
- Legacy entry page redirects checked.
