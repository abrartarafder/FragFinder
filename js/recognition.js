import { findPerfume } from "./catalog.js";

// The worker runs OCR (optical character recognition) outside the main page.
// Load the English model once, on the first scan.
let reader;
async function getReader() {
  if (!reader) {
    reader = Tesseract.createWorker("eng", Tesseract.OEM.LSTM_ONLY, {
      workerPath: "vendor/ocr/worker.min.js",
      workerBlobURL: false,
      corePath: "vendor/ocr/tesseract-core-lstm.wasm.js",
      langPath: "vendor/ocr",
      cacheMethod: "none",
      errorHandler: error => console.error(error)
    });
  }
  return reader;
}

// Enlarge a centered piece of the image and improve the contrast for small print.
function prepareImage(source, fraction) {
  const width = source.videoWidth;
  const height = source.videoHeight;
  const cropWidth = width * fraction;
  const cropHeight = height * fraction;
  const scale = Math.min(2, 1350 / Math.max(cropWidth, cropHeight));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(cropWidth * scale);
  canvas.height = Math.round(cropHeight * scale);

  const context = canvas.getContext("2d");
  context.fillStyle = "white";
  context.fillRect(0, 0, canvas.width, canvas.height);
  if (fraction < 1) context.filter = "grayscale(1) contrast(1.6)";
  context.drawImage(source,
    (width - cropWidth) / 2, (height - cropHeight) / 2, cropWidth, cropHeight,
    0, 0, canvas.width, canvas.height);
  return canvas;
}

async function readLabel(source, catalog) {
  // Take both snapshots now so they show the same frame, even with live video.
  const center = prepareImage(source, 0.4);
  const full = prepareImage(source, 1);
  const worker = await getReader();
  // The center often shows the name, while the full photo can reveal the brand.
  const options = { tessedit_pageseg_mode: Tesseract.PSM.SPARSE_TEXT };
  const closeUp = await worker.recognize(center, options);
  const bottle = await worker.recognize(full, options);
  const perfume = findPerfume(closeUp.data.text + "\n" + bottle.data.text, catalog);
  // Reuse the exact frame we read. It stays in memory until the next scan.
  return perfume ? { perfume, frame: full } : null;
}

// Give the user a way to retry if a model file is missing or the worker stalls.
export async function identify(source, catalog) {
  let timer;
  const timeout = new Promise((resolve, reject) => {
    timer = setTimeout(() => reject(new Error("Reader timed out")), 30000);
  });
  try {
    return await Promise.race([readLabel(source, catalog), timeout]);
  } catch (error) {
    reader?.then(worker => worker.terminate()).catch(() => {});
    reader = null;
    throw error;
  } finally {
    clearTimeout(timer);
  }
}
