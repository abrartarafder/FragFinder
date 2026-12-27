// Each profile file holds 1,000 entries. Only load one after a match.
const byId = id => document.getElementById(id);
const edition = byId("edition");
let request;

export function clearProfile() {
  request?.abort();
  byId("bottle").replaceChildren();
  edition.replaceChildren();
  edition.onchange = null;
  for (const id of ["bottle", "edition", "editionLabel", "editionText", "profile", "loading"]) {
    byId(id).hidden = true;
  }
}

function editionLabel(item) {
  const type = item.concentration || "Concentration unknown";
  const short = { "Eau de Parfum": "EDP", "Eau de Toilette": "EDT", "Eau de Cologne": "EDC" };
  const label = short[type] ? type + " (" + short[type] + ")" : type;
  return [item.variant, label, item.year].filter(Boolean).join(" · ");
}

export function showProfile({ perfume, frame }, catalog) {
  byId("bottle").replaceChildren(frame);
  byId("bottle").hidden = false;

  // Keep other editions available when the small print was hard to read.
  const versions = catalog.filter(item => item.brand === perfume.brand && item.name === perfume.name);
  if (versions.length > 1) {
    for (const item of versions) edition.add(new Option(editionLabel(item), item.id));
    edition.value = perfume.id;
    byId("editionLabel").hidden = false;
    edition.hidden = false;
    edition.onchange = () => loadProfile(versions[edition.selectedIndex]);
  } else {
    byId("editionText").textContent = editionLabel(perfume);
    byId("editionText").hidden = false;
  }
  loadProfile(perfume);
}

async function loadProfile(perfume) {
  const id = perfume.id;
  byId("bottle").querySelector("img")?.remove();
  byId("bottle").setAttribute("aria-label", "Bottle from your scan");
  show("year", perfume.year);
  request?.abort();
  request = new AbortController();
  const signal = request.signal;
  byId("profile").hidden = true;
  byId("loading").textContent = "Loading fragrance details…";
  byId("loading").hidden = false;
  try {
    const file = Math.floor(id / 1000);
    const response = await fetch("data/profiles/" + file + ".json", { signal });
    if (!response.ok) throw new Error("Profile unavailable");
    const profiles = await response.json();
    if (signal.aborted) return;
    const data = profiles[id % 1000];
    if (!Object.keys(data).length) {
      byId("loading").textContent = "No scent details are listed for this edition yet.";
      return;
    }
    if (data.imageId) showBottle(data.imageId, signal);
    renderProfile(data);
    byId("loading").hidden = true;
    byId("profile").hidden = false;
  } catch {
    if (!signal.aborted) byId("loading").textContent = "Couldn’t load the details. Check your connection.";
  }
}

// Only the catalog photo ID goes to the image host. If it fails, keep the scan.
function showBottle(imageId, signal) {
  const photo = new Image();
  photo.alt = "";
  photo.referrerPolicy = "no-referrer";
  photo.onload = () => {
    if (signal.aborted) return;
    byId("bottle").append(photo);
    byId("bottle").setAttribute("aria-label", "Bottle of " + byId("name").textContent);
  };
  photo.src = "https://fimgs.net/mdimg/perfume/375x500." + imageId + ".jpg";
}

// Build a short description from the notes that are actually listed.
function describe(data) {
  const pair = notes => notes.slice(0, 2).join(" and ").toLowerCase();
  if (data.top && data.middle && data.base) {
    return "Opens with " + pair(data.top) + ", moves into " + pair(data.middle) +
      " and settles into " + pair(data.base) + ".";
  }
  if (data.notes) return "Features " + pair(data.notes) + ".";
  if (data.accords) return "Led by " + pair(data.accords) + " accords.";
  return "";
}

// Occasion is a suggestion. Prefer community votes for season and time of day.
function wearIdeas(data) {
  const scent = [data.family, ...(data.accords || []).slice(0, 3)].join(" ").toLowerCase();
  const warm = /amber|vanilla|leather|tobacco|warm spicy|gourmand/.test(scent);
  const fresh = /fresh|green|citrus|aquatic|marine|floral/.test(scent);
  const seasons = { spring: "Spring", summer: "Summer", autumn: "Fall", winter: "Winter" };
  const times = { day: "Daytime", night: "Nighttime" };
  let season = data.seasons?.map(s => seasons[s]).join(" · ");
  let time = data.time?.map(t => times[t]).join(" · ");
  if (warm || fresh) {
    season ||= fresh ? "Spring · Summer" : "Fall · Winter";
    time ||= fresh ? "Daytime" : "Nighttime";
  }
  let occasion;
  if (time?.startsWith("Night")) occasion = data.sillage >= 3 ? "Date night · Party" : "Date night · Formal";
  else if (time) occasion = data.sillage >= 3 ? "Casual · Party" : "Casual · Office";
  else if (data.family || data.accords) occasion = "Casual";
  show("season", season);
  show("time", time);
  show("occasion", occasion);
  byId("suggestions").textContent = data.seasons && data.time
    ? "Suggested occasions. Season and time reflect community votes."
    : "Suggestions based on the scent profile.";
}

function show(id, value) {
  byId(id).textContent = value || "Not listed";
}

function renderProfile(data) {
  const gender = { male: "Masculine", female: "Feminine", unisex: "Unisex" };
  show("family", data.family || (data.accords ? data.accords[0] + " · estimated family" : "Family unknown"));
  show("gender", gender[data.gender] || "Gender unknown");
  show("rating", data.rating ? "★ " + data.rating : "Unrated");
  byId("description").textContent = describe(data);
  byId("accords").replaceChildren();
  for (const accord of data.accords || []) {
    const tag = document.createElement("li");
    tag.textContent = accord;
    byId("accords").append(tag);
  }

  // A flat note list has no verified timing. Keep it together.
  const tiered = data.top || data.middle || data.base;
  document.querySelector(".notes").hidden = !tiered;
  byId("notes").hidden = Boolean(tiered);
  for (const level of ["top", "middle", "base", "notes"]) show(level, data[level]?.join(", "));
  wearIdeas(data);

  // Most common vote for each scale, starting at 1.
  const duration = ["", "Very short", "Short", "About 3–6 hours", "About 7–12 hours", "12 hours or more"];
  const trail = ["", "Intimate", "Moderate", "Strong", "Very strong"];
  const reach = ["", "Close to skin", "Within arm’s reach", "Noticeable beyond arm’s reach", "Wide reach"];
  show("longevity", duration[data.longevity]);
  show("sillage", trail[data.sillage]);
  show("projection", reach[data.sillage]);
  byId("estimates").textContent = data.sillage
    ? "Community estimates. Projection is inferred from sillage."
    : data.longevity ? "Estimated from community votes." : "";
  show("perfumer", data.perfumers?.join(", "));
  show("price", data.price);
  byId("source").textContent = data.priceSource || "";

  byId("similar").replaceChildren();
  for (const [name, brand] of data.similar || data.related || []) {
    const item = document.createElement("li");
    const house = document.createElement("small");
    house.textContent = brand;
    item.append(name, house);
    byId("similar").append(item);
  }
  byId("similarSource").textContent = data.similar ? "Suggested by the community"
    : data.related ? "Based on shared accords" : "No comparisons available";
}
