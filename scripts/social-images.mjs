import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const publicDir = fileURLToPath(new URL("../public/", import.meta.url));
const ink = "#161719";

// Pango uses the first installed font in the list on Windows or Linux.
async function label(value, style, width, color = ink) {
  const font = `Arial,Liberation Sans,DejaVu Sans,sans-serif ${style}`;
  const escaped = value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const text = `<span foreground="${color}">${escaped}</span>`;
  return sharp({ text: { text, font, width, rgba: true, wrap: "word-char" } })
    .png()
    .toBuffer({ resolveWithObject: true });
}

export async function writeSocialImages(pages, outDir) {
  const logo = path.join(publicDir, "brand.svg");
  const mark = await sharp(logo, { density: 144 }).resize(58).png().toBuffer();
  const brand = await label("LGJ Rocketry", "bold 34", 430);
  for (const page of pages) {
    const title = await label(page.title, "bold 74", 480);
    const subtitle = await label(page.subtitle, "30", 480, "#61656b");
    const subtitleTop = 558 - subtitle.info.height;
    const photo = page.photo
      ? await sharp(path.join(publicDir, page.photo))
          .autoOrient()
          .resize(600, 550, { fit: "inside" })
          .png()
          .toBuffer({ resolveWithObject: true })
      : await sharp(logo, { density: 960 }).resize(440).png().toBuffer({ resolveWithObject: true });

    const file = path.join(outDir, page.image);
    await mkdir(path.dirname(file), { recursive: true });
    await sharp({ create: { width: 1200, height: 630, channels: 3, background: "white" } })
      .composite([
        { input: mark, left: 54, top: 48 },
        { input: brand.data, left: 124, top: 61 },
        { input: title.data, left: 58, top: subtitleTop - 36 - title.info.height },
        { input: subtitle.data, left: 60, top: subtitleTop },
        {
          input: photo.data,
          left: 860 - Math.floor(photo.info.width / 2),
          top: 315 - Math.floor(photo.info.height / 2),
        },
      ])
      .jpeg({ quality: 90, chromaSubsampling: "4:4:4" })
      .toFile(file);
  }
}
