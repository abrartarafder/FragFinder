**Trouble getting a match?** Tilt the bottle slightly to reduce glare. If the lettering is faint, curved, or highly stylized, try scanning the box instead.

## What a match shows

| Section | Available details |
| --- | --- |
| Fragrance profile | Name, brand, concentration, gender, release year, perfumer, and bottle photo |
| Scent | Fragrance family, main accords, a short description, and top, middle, and base notes |
| When to wear | Suggested occasions, seasons, and time of day |
| Performance | Estimated longevity, projection, and sillage |
| Comparisons | Community rating, recorded price range, and similar fragrances |

Coverage varies by edition. Some fragrances have a single list of notes. Prices reflect the listed source and year and may vary by bottle size.

## How recognition works

FragFinder uses Tesseract.js for optical character recognition (OCR). It reads the label on your device, then compares the text with a catalog of 59,266 fragrance editions. Only fragrances in the catalog can be matched.

FragFinder uses no AI service for bottle identification. Catalog photos appear only after a text match. If the scanner reads “Dior Sauvage” but misses “Eau de Parfum,” it may show a different edition with different notes.

### Camera privacy

Camera frames stay on your device. FragFinder clears the previous frame when you start another scan. When a catalog photo is available, your browser requests it from `fimgs.net` using the product ID.

## Run locally

FragFinder uses HTML, CSS, and JavaScript. With Python 3 installed, run this command from the project folder.

```sh
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000/) in your browser. No build step or API key is required.

## Catalog and license

`data/perfumes.json` lists fragrance names and editions. The scanner loads the matching details from `data/profiles/` after recognition. Each file holds up to 1,000 profiles. When editing, keep IDs aligned with their positions. For example, ID 16472 uses entry 472 in `16.json`, counting from zero.

The combined catalog is shared under **CC BY-NC-SA 4.0**. See [data sources and license](data/LICENSE.md) for attribution, permitted uses, and how the estimates are calculated.