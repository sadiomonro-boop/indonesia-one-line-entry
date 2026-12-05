// Indonesia in One Line — make.fun entry.
// Writes one line (max 280 chars) promoting Indonesia to the world,
// then validates it the way the sealed gate does: UTF-8, 1-280 chars,
// not only whitespace. Deterministic: the same fixed string every run,
// written with no trailing newline so the file holds exactly the line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The sate smoke hits you before you see the grill — charcoal, peanut sauce, a plastic stool at a Yogyakarta night market. Indonesia tastes like that, and it costs less than your Friday takeaway.";

const MAX_CHARS = 280;

function main(): void {
  const chars = [...ENTRY]; // spread counts Unicode code points, as the gate does
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(`entry is ${chars.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
