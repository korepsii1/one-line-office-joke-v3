import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const botDir =
  process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));

mkdirSync(outDir, { recursive: true });
const entry = readFileSync(join(botDir, "entry.txt"), "utf-8");

// The joke must be exactly one line; a stray newline inside the text
// would break the "one-line" rule, so fail loudly instead of shipping it.
const lines = entry.replace(/\n$/, "").split("\n");
if (lines.length !== 1 || lines[0].length === 0) {
  throw new Error(`entry.txt must contain exactly one non-empty line, got ${lines.length} line(s)`);
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry);

// Round-trip check: what we wrote must be byte-identical to the source.
if (readFileSync(outPath, "utf-8") !== entry) {
  throw new Error("output entry.txt differs from source entry.txt");
}
console.log(`Wrote entry.txt (${entry.length} bytes, ${lines[0].length} chars) to ${outDir}`);
