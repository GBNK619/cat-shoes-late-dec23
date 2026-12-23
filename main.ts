import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late — my cat sat on both warm shoes, stared unblinkingly for 11 minutes, and treated my 9 a.m. meeting like a suggestion.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (line.trim() !== line || line.length === 0) {
  throw new Error("Entry must be non-empty with no leading/trailing whitespace.");
}
if (line.length > 159) {
  throw new Error(`Entry is ${line.length} characters; maximum is 159.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");

console.log(line);
console.log(`Characters: ${line.length}/159`);
console.log(`Wrote: ${join(outputDir, "entry.txt")}`);
