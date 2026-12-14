import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The assistant helps, technically: overwhelm, but color-coded and optimized.
const ENTRY =
  "I told my AI I was overwhelmed; it made a color-coded plan to be overwhelmed more efficiently.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), `${ENTRY}\n`, "utf8");
}

main();
