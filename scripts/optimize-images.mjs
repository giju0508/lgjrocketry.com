import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(new URL("../", import.meta.url));
const publicDir = path.join(root, "public");
const widths = [320, 640, 1024, 1600, 2048];
const manifest = {};

// Use the report's white gutters as viewport boundaries. Each standalone
// chart keeps its original labels and legend without replotting any data.
async function exportReportPlots() {
  const report = await readFile(path.join(publicDir, "images/alpm/alpm-static-fire-02-report.png"));
  const { width, height } = await sharp(report).metadata();
  if (width !== 2700 || height !== 1800) {
    throw new Error("ALPM report layout changed. Review the four chart viewports.");
  }
  const panels = [
    ["overview", 0, 56, 872],
    ["thrust", 1350, 56, 872],
    ["pressure", 0, 928, 872],
    ["impulse", 1350, 928, 872],
  ];
  const folder = path.join(publicDir, "optimized/plots");
  await mkdir(folder, { recursive: true });
  for (const [name, x, y, panelHeight] of panels) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1390" height="${panelHeight + 40}" viewBox="0 0 1390 ${panelHeight + 40}">
      <title>ALPM static fire 02 — ${name}</title>
      <rect width="100%" height="100%" fill="white"/>
      <svg x="20" y="20" width="1350" height="${panelHeight}" viewBox="${x} ${y} 1350 ${panelHeight}" overflow="hidden">
        <image width="${width}" height="${height}" href="data:image/png;base64,${report.toString("base64")}"/>
      </svg>
    </svg>`;
    await writeFile(path.join(folder, `alpm-plot-${name}.svg`), svg);
  }
}

async function findImages(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? findImages(file) : /\.(png|jpe?g)$/i.test(file) ? [file] : [];
  }));
  return files.flat().sort();
}

await exportReportPlots();
const images = [...await findImages(path.join(publicDir, "images")), path.join(publicDir, "LGJLogo.png")];

for (const file of images) {
  const input = await readFile(file);
  // Include encoder settings in the hash so regenerated assets remain safe to cache.
  const hash = createHash("sha256").update(input).update("webp-v1-78-84").digest("hex").slice(0, 12);
  const source = path.relative(publicDir, file).split(path.sep).join("/");
  const metadata = await sharp(input).metadata();
  const rotated = [5, 6, 7, 8].includes(metadata.orientation);
  const width = rotated ? metadata.height : metadata.width;
  const height = rotated ? metadata.width : metadata.height;
  const targetWidths = [...new Set(widths.map((size) => Math.min(size, width)))];
  const preview = await sharp(input).rotate().resize({ width: 32, withoutEnlargement: true }).webp({ quality: 35 }).toBuffer();
  const variants = [];

  for (const size of targetWidths) {
    const outputPath = `/optimized/${source}.${hash}.${size}.webp`;
    const destination = path.join(publicDir, outputPath);
    await mkdir(path.dirname(destination), { recursive: true });
    const existing = await stat(destination).catch(() => null);
    if (!existing) {
      const output = await sharp(input).rotate().resize({ width: size, withoutEnlargement: true })
        .webp({ quality: size <= 640 ? 78 : 84, effort: 5 }).toBuffer();
      await writeFile(destination, output);
    }
    variants.push({ src: outputPath, width: size });
  }

  manifest[`/${source}`] = {
    width,
    height,
    placeholder: preview.toString("base64"),
    variants,
  };
}

await writeFile(path.join(root, "src/content/imageManifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Optimized ${images.length} images. Originals preserved; manifest and responsive WebP files generated.`);
