# FragFinder

**[Open FragFinder on GitHub Pages](https://abrartarafder.github.io/FragFinder/)** · [Watch the 9-second demo (MOV)](demo.mov)

FragFinder is a browser-based fragrance scanner. Point your phone’s camera at a perfume bottle or box to identify the fragrance, explore its notes, and find similar scents. The result appears on the same page, with no app to install or photo to upload.

Two bottles can share a name and still smell different. FragFinder uses the concentration printed on the label to help you find the right edition and see what sets it apart.

<p align="center">
  <a href="demo.mov">
    <img src="demo_img.jpg" width="300" alt="Watch the FragFinder demo. The preview shows the Dior Sauvage Eau de Toilette result, including fragrance notes, wear suggestions, and performance.">
  </a>
</p>

> **A clear, readable label is essential.** FragFinder reads printed text. It cannot identify an unlabeled bottle by its shape, color, or logo alone.

## How to scan

1. [Open FragFinder](https://abrartarafder.github.io/FragFinder/), select **Tap to scan**, and allow camera access.
2. Center the brand and fragrance name in the frame. Include the concentration if it’s visible, such as **Eau de Toilette (EDT)** or **Eau de Parfum (EDP)**.
3. Hold the camera steady while FragFinder reads the label. The camera stops when a match appears.
4. If **Check edition** appears, choose the version on your bottle. You can switch editions without scanning again.

If the text is hard to read, try brighter, indirect light or tilt the bottle to reduce glare. The box often has clearer lettering than curved or reflective glass.

## Why the edition matters

For **Dior Sauvage**, the Eau de Toilette lists cedar and labdanum among its base notes. The Eau de Parfum pairs ambroxan with vanilla.

| Notes | Eau de Toilette (2015) | Eau de Parfum (2018) |
| --- | --- | --- |
| Top | Calabrian bergamot, pepper | Bergamot |
| Middle | Sichuan pepper, lavender, pink pepper, vetiver, patchouli, geranium, elemi | Sichuan pepper, lavender, star anise, nutmeg |
| Base | Ambroxan, cedar, labdanum | Ambroxan, vanilla |

If the scanner can read “Dior Sauvage” but misses the concentration, it may suggest the wrong edition. Use **Check edition** to compare the two profiles.

## What you’ll see in a result

- **Fragrance profile** includes the name, brand, bottle photo, concentration, gender, release year, and perfumer.
- **Scent** covers the fragrance family, main accords, and a short description. Top, middle, and base notes describe how the scent develops over time.
- **When to wear** suggests occasions, seasons, and times of day.
- **Performance** estimates how long the scent lasts (longevity), how far it carries (projection), and the trail it leaves (sillage).
- **Comparisons** include similar fragrances, community ratings, and recorded prices where available.

Some editions have only a single list of notes or limited profile information. Wear suggestions and performance estimates are guides. Prices reflect the source, date, and available bottle sizes.

## How it works

FragFinder is built with HTML, CSS, and JavaScript. It runs on GitHub Pages without a backend or an API key.

1. **Read the label.** Tesseract.js uses optical character recognition (OCR) to turn the printed words into text on your device. It reads both the full camera frame and a close-up of the center.
2. **Find a match.** JavaScript compares the text with a catalog of 59,266 fragrance editions. It accounts for differences in capitalization, accents, and punctuation, then checks the brand, name, and any visible edition details.
3. **Load the profile.** After a match, the browser downloads just the group of profiles containing that edition. This keeps the initial page load small.

Only fragrances in the catalog can be identified. There is no AI service comparing your camera feed with a database of bottle images. The bottle photo shown in a result is retrieved after the text match.

### Camera privacy

Camera frames stay on your device. FragFinder keeps no scan history and clears the previous frame when you start a new scan. When a catalog photo is available, the browser requests it from `fimgs.net` using the product ID.

## Run the project locally

If you have Python 3 installed, open a terminal in the project folder and run this command.

```sh
python3 -m http.server 8000
```

Visit [localhost:8000](http://localhost:8000/) and allow camera access. No build step is required.

## Project files

| File | Purpose |
| --- | --- |
| [index.html](index.html) and [style.css](style.css) | Scanner interface and responsive layout |
| [js/app.js](js/app.js) | Camera permissions, scanning, and retries |
| [js/recognition.js](js/recognition.js) | Image preparation and text recognition |
| [js/catalog.js](js/catalog.js) | Matching names, brands, and editions |
| [js/profile.js](js/profile.js) | Loading and displaying fragrance details |
| [data/perfumes.json](data/perfumes.json) and [data/profiles/](data/profiles/) | Searchable catalog and fragrance profiles |

Each profile file holds up to 1,000 entries. For example, Dior Sauvage EDT has ID `16472`, which points to entry `472` in `data/profiles/16.json`, counting from zero. Keep these positions aligned when editing the catalog.

## Data sources and license

The catalog starts with [JennyIseev’s fragrance analysis dataset](https://github.com/JennyIseev/fragrance-analysis) and combines it with additional fragrance records, community votes, and price observations.

The combined catalog is shared under **CC BY-NC-SA 4.0**. See [data sources and licensing](data/LICENSE.md) for attribution, reuse terms, and an explanation of how the estimates are calculated.
