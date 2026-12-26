import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Spread 8g mayo-butter outside 2x14mm sourdough (90g), fill edge-to-edge with 45g grated sharp cheddar + 25g Gruyere + 2g Dijon, cook 160C 3min/side, lid first 60s to steam-melt, rest 1min on a rack.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} outside 1-200`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (!entry.endsWith(".")) {
  throw new Error("entry must end with a period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`chars=${entry.length}`);
