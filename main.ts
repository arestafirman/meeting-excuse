import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Can't make it — I asked the group chat who's going. 14 people read it. Nobody answered.";

const length = [...ENTRY].length;
if (length < 1 || length > 140) {
  throw new Error(`entry length ${length} outside gate 1-140 characters`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

console.log(`entry written: ${length} characters`);
