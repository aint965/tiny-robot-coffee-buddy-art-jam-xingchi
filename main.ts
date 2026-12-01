import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Tiny Robot Coffee Buddy Art Jam — the entry is a single shipped picture.
// This program validates it, then writes it byte for byte to the grading
// output directory. It fails loudly instead of writing a bad file.
// Node 22, standard library only, no network, deterministic.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const MAX_BYTES = 1_048_576;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

// PNG signature: 89 50 4E 47 0D 0A 1A 0A.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function fail(message: string): never {
  console.error(`error: entry.png failed validation: ${message}`);
  process.exit(1);
}

const sourcePath = join(here, "entry.png");
let bytes: Buffer;
try {
  bytes = readFileSync(sourcePath);
} catch (error) {
  fail(`could not read shipped entry.png: ${(error as Error).message}`);
}

if (bytes.length > MAX_BYTES) {
  fail(`file size ${bytes.length} bytes exceeds the 1,048,576 byte limit`);
}

if (bytes.length < 33 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
  fail("missing or invalid PNG signature (first 8 bytes)");
}

// IHDR chunk: length (4 bytes, big-endian) at offset 8, type "IHDR" at
// offset 12, then width (4 bytes, big-endian) at offset 16 and height at
// offset 20. It must be the first chunk.
const ihdrLength = bytes.readUInt32BE(8);
const ihdrType = bytes.toString("latin1", 12, 16);
if (ihdrType !== "IHDR" || ihdrLength !== 13) {
  fail(`first chunk is not a valid IHDR chunk (type "${ihdrType}", length ${ihdrLength})`);
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
  fail(`dimensions are ${width}x${height}, expected 1024x1024`);
}

// All checks passed — only now create the output directory and write.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), bytes);
console.log(`wrote entry.png (${width}x${height}, ${bytes.length} bytes) to ${outDir}`);
