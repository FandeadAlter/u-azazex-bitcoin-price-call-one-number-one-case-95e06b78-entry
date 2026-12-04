import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "BTC/USD at 21:00 WIB (14:00 UTC) on 5 Dec 2026: $52,850. After the 10% flush to ~$50,200, capitulation volume and the held $50k floor favour an oversold relief bounce toward $52,884 realized price, capped by weekend liquidity. A close below $50,000 voids it.";

const outputPath = "/output/entry.txt";

if (entry.trim().length === 0 || entry.length > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${entry.length}`);
}
if (!/\$\d{2},\d{3}/.test(entry)) {
  throw new Error("Entry must name a specific BTC/USD price");
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(entry);
console.log(`Characters: ${entry.length}`);
