# FragFinder catalog

The combined JSON catalog in this folder is shared under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Keep this file with the data. The license applies to the combined catalog. Code, fonts and third-party photographs have separate terms.

## Sources

- [JennyIseev, fragrance-analysis](https://github.com/JennyIseev/fragrance-analysis#data) supplies the base catalog. The Parfumo data was compiled by Olga G. Miufana and republished by ibrahimqasimi under [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
- [Le Decanteur, Fragrantica Perfumes](https://www.kaggle.com/datasets/ledecanteur/fragrantica-perfumes) supplies additional fragrance records, family, notes, perfumers, ratings, votes, comparisons and photo IDs under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). The browser loads available product photos directly from fimgs.net.
- [Scento — https://www.scento.com/perfume-database](https://www.scento.com/perfume-database) supplies additional concentrations and notes under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Nady Inky, Sephora Products and Skincare Reviews](https://www.kaggle.com/datasets/nadyinky/sephora-products-and-skincare-reviews) supplies US prices from March 2023 under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [10ML, European perfume prices](https://huggingface.co/datasets/10ml/perfume-prices-europe) supplies 2026 European price observations under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Processing and limitations

Records were cleaned, deduplicated, joined by normalized brand, name, concentration and year where possible, and divided into static files. Some names and editions were reconciled manually. Editions may differ between catalogs. The scanner suggests a default edition when the label lacks enough information.

Descriptions summarize listed notes and accords. Untiered notes are kept together. Ratings use the source scale of five or ten. Suggested seasons and times use the leading community choices when available. Otherwise they use accords. Occasions are suggestions based on the scent profile. Similarities use positive community comparisons or at least three shared accords.

Longevity and sillage show the most common response when at least three votes exist. Approximate hours follow the [historical longevity categories](https://kafkaesqueblog.com/2014/04/11/serge-lutens-feminite-du-bois/). Projection is a rough estimate based on sillage. Actual wear varies.

Prices are snapshots across available sizes or markets and can include travel sizes. Single amounts indicate just one observed price. No live prices are queried.

## Additional US price observations from Nordstrom, 2026

- [Chanel Bleu de Chanel Eau de Parfum](https://www.nordstrom.com/s/bleu-de-chanel-eau-de-parfum-spray/3948795)
- [Chanel Bleu de Chanel Eau de Toilette](https://www.nordstrom.com/s/chanel-bleu-de-chanel-eau-de-toilette-spray/3118978)
- [Chanel Bleu de Chanel Parfum](https://www.nordstrom.com/s/bleu-de-chanel-parfum-spray/4953678)
- [Chanel Chance Eau Tendre Eau de Parfum](https://www.nordstrom.com/s/chanel-chance-eau-tendre-eau-de-parfum/5156057)
- [Chanel Chance Eau Tendre Eau de Toilette](https://www.nordstrom.com/s/chanel-chance-eau-tendre-eau-de-toilette-spray/3081847)
- [Chanel N°5 Eau de Parfum](https://www.nordstrom.com/s/chanel-n5-eau-de-parfum-spray/2826872)
- [Creed Aventus Eau de Parfum](https://www.nordstrom.com/s/creed-aventus-fragrance/3658281)
- [Dior Miss Dior Eau de Parfum](https://www.nordstrom.com/s/miss-dior-eau-de-parfum/9163601)
- [Dior Sauvage Eau de Parfum](https://www.nordstrom.com/s/dior-sauvage-eau-de-parfum/4897958)
- [Dior Sauvage Eau de Toilette](https://www.nordstrom.com/s/dior-sauvage-eau-de-toilette/4137365)
- [Dior Sauvage Elixir](https://www.nordstrom.com/s/sauvage-elixir-fragrance/6432095)
- [Dior Sauvage Parfum](https://www.nordstrom.com/s/dior-sauvage-parfum/5366109)
- [Giorgio Armani Acqua di Giò Eau de Parfum](https://www.nordstrom.com/s/armani-beauty-acqua-di-gio-eau-de-parfum/7879178)
- [Giorgio Armani Acqua di Giò Eau de Toilette](https://www.nordstrom.com/s/armani-beauty-acqua-di-gi-eau-de-toilette/7989866)
- [Lancôme La Vie est Belle Eau de Parfum](https://www.nordstrom.com/s/la-vie-est-belle-eau-de-parfum/3354754)
- [Le Labo AnOther 13 Eau de Parfum](https://www.nordstrom.com/s/an0ther-13-eau-de-parfum/4835770)
- [Le Labo Santal 33 Eau de Parfum](https://www.nordstrom.com/s/santal-33-eau-de-parfum/4335764)
- [Maison Francis Kurkdjian Baccarat Rouge 540 Eau de Parfum](https://www.nordstrom.com/s/baccarat-rouge-540-eau-de-parfum/5495565)
- [Maison Francis Kurkdjian Baccarat Rouge 540 Extrait de Parfum](https://www.nordstrom.com/s/maison-francis-kurkdjian-paris-baccarat-rouge-540-extrait-de-parfum/5495553)
- [Tom Ford Lost Cherry Eau de Parfum](https://www.nordstrom.com/s/tom-ford-lost-cherry-eau-de-parfum-spray/5092103)
- [Tom Ford Tobacco Vanille Eau de Parfum](https://www.nordstrom.com/s/tom-ford-private-blend-tobacco-vanille-eau-de-parfum-spray/3145651)
- [Versace Eros Eau de Parfum](https://www.nordstrom.com/s/versace-eros-eau-de-parfum/5733863)
- [Versace Eros Eau de Toilette](https://www.nordstrom.com/s/versace-eros-eau-de-toilette/3587664)
- [Versace Eros Parfum](https://www.nordstrom.com/s/versace-eros-parfum-fragrance/6493589)
- [Yves Saint Laurent Black Opium Eau de Parfum](https://www.nordstrom.com/s/yves-saint-laurent-black-opium-eau-de-parfum-womens-fragrance/4079855)
- [Yves Saint Laurent Libre Eau de Parfum](https://www.nordstrom.com/s/yves-saint-laurent-libre-eau-de-parfum-spray-fragrance/5349306)
