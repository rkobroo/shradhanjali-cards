# Nepali Shradhanjali Cards - 5 original designs


## Live demo

- Gallery (memorial cards): https://rkobroo.github.io/shradhanjali-cards/
- Editor (memorial cards): https://rkobroo.github.io/shradhanjali-cards/editor.html
- Gallery (प्रशंसा पत्र certificates): https://rkobroo.github.io/shradhanjali-cards/certificates.html
- Editor (certificates): https://rkobroo.github.io/shradhanjali-cards/certificate-editor.html
- Gallery (प्रमाण पत्र certificates): https://rkobroo.github.io/shradhanjali-cards/pramaan.html
- Editor (प्रमाण पत्र): https://rkobroo.github.io/shradhanjali-cards/certificate-editor.html?set=pramaan


Free, original memorial-card designs inspired by the classic layout.
All cards are **A4 portrait (210 × 297 mm)**, print-ready.

| # | Design | Look |
|---|--------|------|
| 1 | Classic | Cream + gold double frame, blue floral corners, Kokila heading |
| 2 | Maroon | Ivory + maroon arch frame, gold lines, floral corners |
| 3 | Teal | White + teal minimal line frame, circle photo, Nirmala UI |
| 4 | Navy | Dark navy + gold art-deco stepped corners, rectangle photo |
| 5 | Blush | Blush + rose-gold dotted scallop, garland, Utsaah serif |

## प्रशंसा पत्र — certificates of appreciation

Five more original templates, **A4 landscape (297 × 210 mm)**, for schools, clubs and organisations.

| # | Design | Look |
|---|--------|------|
| 1 | Crimson Rhododendron (गुराँस) | Crimson + gold ornate frame, rhododendron motif, Kokila heading |
| 2 | Himalayan Blue (हिमाल) | Navy + gold ornate frame, diamond motif, Nirmala UI heading |
| 3 | Heritage Pagoda (पगोडा) | Terracotta + gold ornate frame, pagoda motif, Aparajita heading |
| 4 | Lal Mohar Green (लालमोहर) | Forest green + gold ornate frame, rosette motif, Kokila heading |
| 5 | Modern Nepal (आधुनिक) | Crimson/blue + gold ornate frame, sparkle motif, Nirmala UI heading |

All five share the same layered gold borders, corner filigree and a faint Saraswati watermark; only the palette, heading font and title motif change.

Each certificate includes a school logo placeholder, institution name and address, `प्रशंसा पत्र` title, recipient line with `श्री / सुश्री`, a long detailed citation, wishes, letter number, the B.S. date in the **top-left corner**, three signature blocks, layered ornate gold borders with corner filigree, and a soft low-opacity **Saraswati watermark** — with no school seal.

## प्रमाण पत्र — certificates of achievement / participation

Five more templates in the same five designs, **A4 landscape (297 × 210 mm)**, worded as participation/completion certificates — तालिम (training), खेलकुद (sports), गोष्ठी/कार्यशाला (seminar/workshop), अभियान (campaign), and विज्ञान प्रदर्शनी (science exhibition). Everything else is identical: ornate gold frame, Saraswati watermark, top-left date, three signatures, no seal, and the same tap-to-edit editor via `certificate-editor.html?set=pramaan` (exports named `pramaan-patra.png` / `.pdf`).

## Canva-style text editing

Both editors let you work directly on the card:

- **Tap / click any text** to select it — a gold box and floating toolbar appear.
- **Drag** the text to move it anywhere on the page.
- **Drag a corner handle** (or the toolbar **− / +**) to resize the text.
- **Double-click** (or press **✎**) to retype in place; a single tap does this on touch screens.
- Pick a **font**, **bold / italic**, **alignment** and **colour** from the toolbar; **↺** resets that text block.
- Move, resize and retype changes are saved into the exported **PNG and PDF** exactly as shown.

Tip: on phones the preview moves to the top of the page, and the toolbar stays in a single swipeable row at the bottom of the card.

## Files
- `nepali-*.png` — high-res image (1500×2121, A4 proportion)
- `nepali-*.pdf` — vector PDF, same size
- `nepali-*.html` — editable source
- `prashansa-*.png` — certificate image (2100×1485, A4 proportion)
- `prashansa-*.pdf` — true A4 landscape PDF (297 × 210 mm), one page
- `prashansa-*.html` — editable certificate source
- `pramaan-*.png` — प्रमाण पत्र image (2100×1485, A4 proportion)
- `pramaan-*.pdf` — true A4 landscape PDF (297 × 210 mm), one page
- `pramaan-*.html` — editable प्रमाण पत्र source
- `generate.js` — rebuilds the 5 card HTML files
- `generate-certificates.js` — rebuilds the 5 certificate HTML files
- `generate-pramaan.js` — rebuilds the 5 प्रमाण पत्र HTML files
- `saraswati.webp` — soft-edged Saraswati watermark used behind the certificates (public-domain Raja Ravi Varma painting)
- `make-saraswati.js` — regenerates the feathered watermark from `saraswati.jpg`
- `render.ps1` — re-renders card PNG + PDF after editing
- `canvas-edit.js` — shared Canva-style move/resize/type toolbar used by both editors
- `render-certificates.ps1` — re-renders certificate PNG + PDF after editing
- `render-pramaan.ps1` — re-renders प्रमाण पत्र PNG + PDF after editing
- `certificates.html` — certificate gallery
- `pramaan.html` — प्रमाण पत्र gallery
- `certificate-editor.html` — certificate editor
- `nepali-shradhanjali-cards.zip` — all 5 memorial cards (PNG + PDF + HTML + generators)
- `prashansa-patra-certificates.zip` — all 5 certificates (PNG + PDF + HTML + generators)
- `pramaan-patra-certificates.zip` — all 5 प्रमाण पत्र (PNG + PDF + HTML + generators)
- `preview.html` — contact sheet of all card designs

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
- download an A4-proportion **PNG** or a true **A4 portrait PDF**

## Certificate editor

Open https://rkobroo.github.io/shradhanjali-cards/certificate-editor.html (or run `certificate-editor.html` locally next to the `prashansa-*.html` files).

- switch between the five designs — each keeps its own frame, ornaments and palette
- edit the school name, address, heading, subtitle, intro, recipient, citation, wish, letter number, top-left date and three signatures
- **upload a school logo** (PNG with transparency works best) or click the logo circle; remove it with one button
- change **heading**, **body**, **frame/accent** and **gold/detail** colours live
- adjust the **heading size** (90–115%) and **main text size** (90–120%) with live sliders
- download an A4-proportion **PNG** or a true **A4 landscape PDF**

Exports are rendered with the browser's own layout engine, so Devanagari conjuncts and matras stay intact.

## Nepali phrases used
- **श्रद्धाञ्जली** — tribute / homage
- **स्वर्गीय** — late / deceased
- **ॐ शान्ति** — Om Shanti (peace)
- **शोकाकुल परिवार** — bereaved family
- **भगवानले उहाँको आत्मालाई चिरशान्ति दिनुहोस्** — May God grant his/her soul eternal peace

## Note
These are original recreations, not the paid CraftyArt template. You can use and edit them freely.
