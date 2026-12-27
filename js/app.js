import { prepareCatalog } from "./catalog.js";
import { identify } from "./recognition.js";
import { showProfile, clearProfile } from "./profile.js";

const home = document.querySelector("#home");
const scanning = document.querySelector("#scanning");
const result = document.querySelector("#result");
const camera = document.querySelector("#camera");
const status = document.querySelector("#status");
const again = document.querySelector("#again");

// Load the fragrance list once and reuse it for the next scan.
async function loadCatalog() {
  const response = await fetch("data/perfumes.json");
  if (!response.ok) throw new Error("Cannot load the fragrance list");
  return prepareCatalog(await response.json());
}

let catalog = loadCatalog().catch(() => null);
let scanId = 0;

function stopCamera() {
  scanId++; // Ignore any result still arriving from this scan.
  camera.srcObject?.getTracks().forEach(track => track.stop());
  camera.srcObject = null;
  scanning.hidden = true;
}

function finish(title, message, match, perfumes) {
  stopCamera();
  result.hidden = false;
  result.classList.toggle("matched", Boolean(match));
  const name = document.querySelector("#name");
  name.textContent = title;
  document.querySelector("#message").textContent = message;
  again.hidden = !match;
  document.querySelector("#retry").hidden = Boolean(match);
  if (match) showProfile(match, perfumes);
  name.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

async function startScan() {
  const id = ++scanId;
  home.hidden = true;
  result.hidden = true;
  again.hidden = true;
  clearProfile();
  scanning.hidden = false;
  status.textContent = "Allow camera access to start scanning.";
  document.querySelector("#stop").focus();

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 } },
      audio: false
    });
    // The user may have cancelled while the permission prompt was open.
    if (id !== scanId) {
      stream.getTracks().forEach(track => track.stop());
      return;
    }
    camera.srcObject = stream;
    await camera.play();
  } catch {
    if (id === scanId) finish("Camera unavailable", "Allow camera access in your browser and try again.");
    return;
  }

  if (id !== scanId) return;
  status.textContent = "Center the name and brand in the frame.";
  try {
    const perfumes = await catalog;
    if (!perfumes) throw new Error("Fragrance list unavailable");

    // Read one frame at a time until we find the name.
    for (let attempt = 0; attempt < 8; attempt++) {
      await new Promise(resolve => setTimeout(resolve, 700));
      if (id !== scanId) return;
      const match = await identify(camera, perfumes);
      if (id !== scanId) return;
      if (match) {
        finish(match.perfume.name, match.perfume.brand, match, perfumes);
        return;
      }
      status.textContent = "Move closer and hold the label steady.";
    }
    finish("No match found", "Try again with the brand and name clearly visible.");
  } catch {
    if (id !== scanId) return;
    catalog = loadCatalog().catch(() => null);
    finish("Scan interrupted", "Check your connection and try again.");
  }
}

function cancel() {
  if (scanning.hidden) return;
  stopCamera();
  home.hidden = false;
  document.querySelector("#scan").focus();
}

document.querySelector("#scan").onclick = startScan;
again.onclick = startScan;
document.querySelector("#retry").onclick = startScan;
document.querySelector("#stop").onclick = cancel;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) cancel();
});
window.addEventListener("pagehide", cancel);
