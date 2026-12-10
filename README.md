# Charwe — Homeward, Village Centre

A character profile website featuring **Charwe**, an original 2D character by **Kelsey Hozheri**, standing directly in her illustrated Zimbabwean village. Built with basic HTML, CSS and JavaScript. No framework, package installation or build step is needed.

## Run the website

Open `index.html` in a current browser. Alternatively, use VS Code Live Server, or run this command from the project folder:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Keep the terminal running; press Ctrl+C to stop it.

## Where to edit

| File | Purpose |
| --- | --- |
| `index.html` | Header, village scene, feedback form, story, artwork and artist sections |
| `StyleSheet1.css` | Colours, typography, layouts, mobile image crop and artwork viewer |
| `script.js` | Browser-only feedback preview and optional artwork dialog |
| `images/charwe-village-centre.png` | Chosen hero illustration, with Charwe integrated into the central village path |
| `images/village-original.jpg` | Original village environment artwork |
| `images/charwe-character-sheet.png` | Original character sheet, converted from TIFF for browser support |

The hero uses the village-centre composition from the approved Homeward demo. Its heading, navigation, buttons and form are real HTML elements. Charwe is part of the scene image. On phones and tablets the heading sits above the illustration, and the crop keeps Charwe in focus. The full illustration is also available in the artwork viewer.

## Feedback form

The form has an optional name, a required favourite detail, a required rating from 1 to 5, and written feedback between 10 and 800 characters. It rejects blank or whitespace-only feedback and shows a preview of the visitor’s answers. **This is a demo: nothing is sent or saved.** JavaScript is required for previews; without it, the button stays disabled and a note explains why. Visitor text is displayed using `textContent`, never interpreted as HTML.

Choosing a detail reveals an optional follow-up question and answer box:

| Selected detail | Follow-up question |
| --- | --- |
| Charwe’s character design | Which detail in Charwe’s appearance caught your eye, and why? |
| Her place in the village | How does Charwe’s position in the village affect the scene? |
| The village environment | Which part of the village would you like to explore, and why? |
| The colours and atmosphere | What mood do the colours and lighting create for you? |

Each answer can contain up to 800 characters and appears under its question in the preview when provided. Switching choices keeps a separate draft for each question until the page is closed or reloaded. Returning to “Choose a detail” hides and disables the answer box. The existing “Your thoughts” field remains available for general feedback. Changing the selection or follow-up answer hides an earlier preview until it is generated again.

## Artwork viewer and accessibility

Artwork links work as ordinary image links without JavaScript. With dialog support, they open a viewer that supports the close button, Escape, outside-click dismissal, and returning focus to the link that opened it. The page includes labelled form controls, keyboard rating selection, visible focus states, a skip link and reduced-motion support.

## Existing links

The earlier entry pages still lead to this home page. Existing `#character`, `#world`, `#sketchbook` and `#artist` links are preserved alongside the new story, artwork and feedback links. The unused earlier repository images remain available for reference.

## Credits and fonts

Original character and village environment artwork: Kelsey Hozheri. The integrated village-centre scene is the chosen Homeward composition developed from those studies.

Google Fonts supplies DM Sans, DM Serif Display and Space Grotesk when online. Local system fonts are used when that service is unavailable. The palette is defined near the top of `StyleSheet1.css`.

## Verification

- JavaScript syntax checked with `node --check script.js`.
- HTML IDs, section links, local file paths and form labels checked.
- Desktop and phone layouts reviewed.
- Required-field rejection, feedback preview, artwork opening, Escape dismissal and focus return checked in a browser.
- Legacy entry-page redirects checked.
