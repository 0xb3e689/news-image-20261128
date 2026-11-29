import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_DIMENSION = 1024;
const MAX_BYTES = 1_048_576;

function buildCrcTable(): Uint32Array {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
}

const CRC_TABLE = buildCrcTable();

function crc32(buf: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

interface PngSummary {
  width: number;
  height: number;
  bitDepth: number;
  colorType: number;
  chunkCount: number;
  byteLength: number;
  sha256: string;
}

const VALID_COLOR_TYPES = new Set([0, 2, 3, 4, 6]);

function validatePng(bytes: Buffer): PngSummary {
  if (bytes.length === 0 || bytes.length > MAX_BYTES) {
    throw new Error(`Image size ${bytes.length} outside allowed 1..${MAX_BYTES} bytes`);
  }
  if (bytes.length < 33 || !bytes.subarray(0, 8).equals(PNG_MAGIC)) {
    throw new Error("Input file does not start with a valid PNG signature");
  }

  let offset = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  let sawIhdr = false;
  let sawPlte = false;
  let sawIdat = false;
  let sawIend = false;
  let chunkCount = 0;

  while (offset + 12 <= bytes.length) {
    const length = bytes.readUInt32BE(offset);
    const typeStart = offset + 4;
    const dataStart = offset + 8;
    const dataEnd = dataStart + length;
    const crcEnd = dataEnd + 4;

    if (crcEnd > bytes.length) {
      throw new Error(`Truncated PNG chunk at offset ${offset}`);
    }

    const type = bytes.subarray(typeStart, dataStart).toString("ascii");
    const expectedCrc = bytes.readUInt32BE(dataEnd);
    const actualCrc = crc32(bytes.subarray(typeStart, dataEnd));
    if (expectedCrc !== actualCrc) {
      throw new Error(`CRC mismatch in ${type} chunk at offset ${offset}`);
    }

    if (chunkCount === 0) {
      if (type !== "IHDR" || length !== 13) {
        throw new Error("First PNG chunk must be a 13-byte IHDR");
      }
      width = bytes.readUInt32BE(dataStart);
      height = bytes.readUInt32BE(dataStart + 4);
      bitDepth = bytes[dataStart + 8];
      colorType = bytes[dataStart + 9];
      if (width < 1 || height < 1 || width > MAX_DIMENSION || height > MAX_DIMENSION) {
        throw new Error(`PNG dimensions ${width}x${height} exceed ${MAX_DIMENSION}x${MAX_DIMENSION}`);
      }
      if (!VALID_COLOR_TYPES.has(colorType) || bitDepth === 0) {
        throw new Error(`Unsupported PNG format bitDepth=${bitDepth} colorType=${colorType}`);
      }
      sawIhdr = true;
    } else if (type === "PLTE") {
      if (length === 0 || length % 3 !== 0) {
        throw new Error(`Invalid PLTE palette length ${length}`);
      }
      sawPlte = true;
    } else if (type === "IDAT") {
      sawIdat = true;
    } else if (type === "IEND") {
      if (length !== 0) {
        throw new Error("IEND chunk must have zero payload bytes");
      }
      sawIend = true;
      offset = crcEnd;
      chunkCount += 1;
      break;
    }

    offset = crcEnd;
    chunkCount += 1;
  }

  if (!sawIhdr || !sawIdat || !sawIend) {
    throw new Error("Missing required PNG chunks (IHDR/IDAT/IEND)");
  }
  if (colorType === 3 && !sawPlte) {
    throw new Error("Indexed-color PNG is missing required PLTE palette chunk");
  }
  if (offset !== bytes.length) {
    throw new Error(`Unexpected ${bytes.length - offset} trailing bytes after IEND`);
  }

  const sha256 = createHash("sha256").update(bytes).digest("hex");
  return { width, height, bitDepth, colorType, chunkCount, byteLength: bytes.length, sha256 };
}

function main(): void {
  const repoDir = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(repoDir, "entry.png");
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const destPath = join(outDir, "entry.png");

  const payload = readFileSync(sourcePath);
  const info = validatePng(payload);

  mkdirSync(outDir, { recursive: true });
  writeFileSync(destPath, payload);

  console.log(
    `Wrote ${destPath} (${info.width}x${info.height}, ${info.byteLength} bytes, ${info.chunkCount} chunks, sha256=${info.sha256.slice(0, 16)})`
  );
}

main();
