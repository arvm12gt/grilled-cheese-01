import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Spread 4g mayo+4g butter outside 2x14mm sourdough (90g total), smear 2g Dijon inside, fill edge-to-edge 45g grated sharp cheddar+25g Gruyere, fry 160C pan 3min/side, lid first 60s, rest 1min on rack.";

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} outside 1-200`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!text.endsWith(".") || text.slice(0, -1).includes(".")) {
    throw new Error("entry must be one sentence ending with a period");
  }
  if (!/^[\x20-\x7e]+$/.test(text)) {
    throw new Error("entry must be pure printable ASCII");
  }
}

validateEntry(entry);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`chars=${entry.length}`);
