# Nepali Shradhanjali Cards - 5 original designs


## Live demo

- Gallery: https://rkobroo.github.io/shradhanjali-cards/
- Editor: https://rkobroo.github.io/shradhanjali-cards/editor.html


Free, original memorial-card designs inspired by the classic layout.
All cards are **1500 × 2100 px** (portrait, 5:7), print-ready.

| # | Design | Look |
|---|--------|------|
| 1 | Classic | Cream + gold double frame, blue floral corners, Kokila heading |
| 2 | Maroon | Ivory + maroon arch frame, gold lines, floral corners |
| 3 | Teal | White + teal minimal line frame, circle photo, Nirmala UI |
| 4 | Navy | Dark navy + gold art-deco stepped corners, rectangle photo |
| 5 | Blush | Blush + rose-gold dotted scallop, garland, Utsaah serif |

## Files
- `nepali-*.png` — high-res image (1500×2100)
- `nepali-*.pdf` — vector PDF, same size
- `nepali-*.html` — editable source
- `generate.js` — rebuilds the 5 HTML files
- `render.ps1` — re-renders PNG + PDF after editing
- `preview.html` — contact sheet of all designs

## How to edit
1. Open the `.html` file in Notepad or VS Code.
2. Change these lines:
   - `<div class="name">श्री ................</div>` — the person's name
   - the `<span class="val">...</span>` inside `.life-date.dob` — date of birth (left of the photo)
   - the `<span class="val">...</span>` inside `.life-date.dod` — date of death (right of the photo)
   - the two `<p class="msg">...</p>` paragraphs — each design already has its own different message
   - `<div class="family">शोकाकुल परिवार</div>`
3. **Add a photo:** inside `<div class="photo ...">`, replace the placeholder `<div class="ph">...</div>` with:
   ```html
   <img src="photo.jpg" style="width:100%;height:100%;object-fit:cover">
   ```
   Put `photo.jpg` in this same folder.
4. Run `render.ps1` (right-click → Run with PowerShell) to regenerate the PNG and PDF.

Or use the online editor — no file editing needed: https://rkobroo.github.io/shradhanjali-cards/editor.html

The editor also lets you:
- pick the **heading**, **body**, **date-label** and **date** colours (applied instantly, and included in PNG/PDF exports)
- upload a photo (or remove it to get the placeholder silhouette)
- click any text on the card to edit it directly
- download a print-ready **1500 × 2100 px** PNG or PDF

## Nepali phrases used
- **श्रद्धाञ्जली** — tribute / homage
- **स्वर्गीय** — late / deceased
- **ॐ शान्ति** — Om Shanti (peace)
- **शोकाकुल परिवार** — bereaved family
- **भगवानले उहाँको आत्मालाई चिरशान्ति दिनुहोस्** — May God grant his/her soul eternal peace

## Note
These are original recreations, not the paid CraftyArt template. You can use and edit them freely.
