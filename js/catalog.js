// Ignore accents, punctuation and capitalization when reading the label.
function normalize(text) {
  return text.toLowerCase().normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\bn[°o]\s*s\b/g, "n5") // The reader sometimes sees N°5 as N°S.
    .replace(/\bn[°o]\s*(\d+)/g, "n$1")
    .replace(/\bysl\b/g, "yves saint laurent")
    .replace(/\bjpg\b/g, "jean paul gaultier")
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

// Prepare the text once so each camera frame can reuse it.
export function prepareCatalog(perfumes) {
  for (const perfume of perfumes) {
    perfume.brandKey = normalize(perfume.brand.split(" / ")[0]);
    perfume.nameKey = normalize(perfume.name);
    perfume.joinedName = perfume.nameKey.replaceAll(" ", "");
  }
  return perfumes;
}

// These words often appear on a label regardless of which bottle it is.
const commonWords = new Set([
  "natural", "luxury", "exclusive", "classic", "fresh", "limited edition",
  "paris", "london", "new york", "original", "intense", "collection", "for men",
  "for women", "pour homme", "pour femme", "homme", "femme", "elixir"
]);

// A bottle can share its name with several different formulas.
function pickEdition(label, editions) {
  const types = [
    ["Extrait de Parfum", /\bextrait\b/],
    ["Eau de Parfum", /\b(eau de parfum|e ?d ?p)\b/],
    ["Eau de Toilette", /\b(eau de toilette|e ?d ?t)\b/],
    ["Eau de Cologne", /\b(eau de cologne|e ?d ?c)\b/],
    ["Parfum", /\bparfum\b/]
  ];
  const printedType = types.find(([, pattern]) => pattern.test(label))?.[0];
  function score(item) {
    const type = item.concentration || "";
    let points = item.year ? 1 : 0;
    if (types.some(([name]) => name === type)) points += 2;
    if (item.variant && label.includes(normalize(item.variant))) points += 8;
    if (item.year && label.includes(" " + item.year + " ")) points += 5;
    if (printedType === type) points += 10;
    // The full formula name wins over a shorter match, e.g. EDP Intense.
    if (type && type !== "Parfum" && label.includes(" " + normalize(type) + " ")) {
      points += 20 + type.length;
    }
    if (printedType && type.startsWith(printedType + " ")) {
      const suffix = normalize(type.slice(printedType.length));
      if (label.includes(" " + suffix + " ")) points += 20;
    }
    return points;
  }
  return editions.reduce((best, item) => score(item) > score(best) ? item : best);
}

export function findPerfume(text, catalog) {
  const label = " " + normalize(text) + " ";
  // Whole words keep N°5 from matching N°50.
  const contains = word => word && label.includes(" " + word + " ");
  let editions = [];
  let bestScore = 0;
  let ambiguous = false;

  for (const perfume of catalog) {
    const name = perfume.nameKey;
    const alias = perfume.aliases?.some(value => contains(normalize(value)));
    if (!contains(name) && !contains(perfume.joinedName) && !alias) continue;
    if (["eau de", "parfum", "perfume", "cologne", "fragrance", "spray", "natural spray"].includes(name)) continue;

    // Short names, numbers and abbreviated names need the brand for context.
    const brandMatches = contains(perfume.brandKey);
    // A brand such as Carolina Herrera is not evidence for its perfume Carolina.
    if (brandMatches && (" " + perfume.brandKey + " ").includes(" " + name + " ")) {
      const rest = label.replaceAll(" " + perfume.brandKey + " ", " ");
      if (!rest.includes(" " + name + " ")) continue;
    }
    if (!brandMatches && (alias || commonWords.has(name) || perfume.joinedName.length < 5 || /^\d+$/.test(name))) continue;

    // Prefer a matching brand, then the most specific name.
    const score = name.length + (brandMatches ? 1000 : 0);

    if (score > bestScore) {
      editions = [perfume];
      bestScore = score;
      ambiguous = false;
    } else if (score === bestScore) {
      if (editions[0].brand === perfume.brand && editions[0].nameKey === name) {
        editions.push(perfume);
      } else {
        ambiguous = true;
      }
    }
  }
  // Two brands with the same name need a clearer label.
  if (!ambiguous && editions.length) return pickEdition(label, editions);
}
