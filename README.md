# FragFinder

Tap the bottle icon and allow camera access. Center the brand, name and concentration on the label. The result appears on the page. If several editions share a name, check the dropdown against your bottle.

FragFinder reads printed labels on your device with Tesseract.js. Glare, missing words and similar labels can cause a wrong match. Your camera frame stays on your device and is cleared on the next scan. When a catalog photo is available, the browser requests it from fimgs.net using the product ID.

## Run locally

In this folder, run `python3 -m http.server 8000` and open [localhost:8000](http://localhost:8000/).

## GitHub Pages

Put this folder’s contents in your repository with `index.html` at the top level. In **Settings → Pages**, select **Deploy from a branch**, **main**, and **/(root)**. Open the published HTTPS link on your phone.

## Fragrance details

`data/perfumes.json` lists the names and editions. Each file in `data/profiles/` holds up to 1,000 results. For example, ID 16472 uses entry 472 in `16.json`, counting from zero. Keep IDs and positions aligned when editing.

Some editions have incomplete records. Wear suggestions and performance are estimates. Prices are dated examples across sizes. See the [data sources and noncommercial license](data/LICENSE.md) before reusing the catalog.
