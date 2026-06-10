// Slice a tall full-page screenshot into legible horizontal bands.
// Usage: IN="/abs/path/capture.png" node scripts/slice.mjs
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { mkdirSync } from "node:fs";

const input = process.env.IN;
if (!input) throw new Error("set IN=/abs/path/to/image.png");

const outDir = fileURLToPath(new URL("../screenshots/ref/", import.meta.url));
mkdirSync(outDir, { recursive: true });

const meta = await sharp(input, { limitInputPixels: false }).metadata();
const { width, height } = meta;
console.log(`input ${width}x${height}`);

const band = 1700; // px tall per slice
let i = 0;
for (let top = 0; top < height; top += band) {
  const h = Math.min(band, height - top);
  await sharp(input, { limitInputPixels: false })
    .extract({ left: 0, top, width, height: h })
    .png()
    .toFile(`${outDir}slice-${String(i).padStart(2, "0")}.png`);
  i++;
}
console.log(`wrote ${i} slices to screenshots/ref/`);
