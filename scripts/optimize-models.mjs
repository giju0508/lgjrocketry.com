import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS, EXTMeshoptCompression } from "@gltf-transform/extensions";
import { MeshoptEncoder } from "meshoptimizer/encoder";

const root = fileURLToPath(new URL("../", import.meta.url));
const publicDir = path.join(root, "public");
// Only these models showed large transfer savings after HTTP compression.
const sources = [
  "/models/ajr-3k/ajr-3k-r07b.glb",
  "/models/alpm/alpm-v2-mounted.glb",
  "/models/vulcan-200/vulcan-200-bombe-rig.glb",
  "/models/vulcan-200/vulcan-200-combustor-rig.glb",
];

async function publish(name, data) {
  const hash = createHash("sha256").update(data).digest("hex").slice(0, 12);
  const ext = path.extname(name);
  const url = `/optimized${name.slice(0, -ext.length)}.${hash}${ext}`;
  const file = path.join(publicDir, url);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, data);
  return url;
}

// model-viewer loads a classic script. Serve the browser-compatible UMD build locally.
const decoderPath = createRequire(import.meta.url).resolve("meshoptimizer/decoder.cjs");
const license = await readFile(path.join(path.dirname(decoderPath), "LICENSE.md"), "utf8");
const decoder = await publish("/models/meshopt-decoder.js",
  `/*! ${license} */\n${await readFile(decoderPath, "utf8")}`);

await MeshoptEncoder.ready;
const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ "meshopt.encoder": MeshoptEncoder });
const models = {};
for (const source of sources) {
  const input = await readFile(path.join(publicDir, source));
  const document = await io.readBinary(input);
  // Encode the existing attributes as-is, without re-quantizing or simplifying the mesh.
  document.createExtension(EXTMeshoptCompression)
    .setRequired(true)
    .setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });
  const output = await io.writeBinary(document);
  models[source] = await publish(source, output);
  console.log(`${source}: ${input.length} -> ${output.length} bytes`);
}

await writeFile(path.join(root, "src/content/modelManifest.json"),
  `${JSON.stringify({ decoder, models }, null, 2)}\n`);
