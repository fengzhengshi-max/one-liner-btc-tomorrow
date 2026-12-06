// one-liner-btc-tomorrow: one exact Bitcoin price for tomorrow's Binance
// BTC/USDT daily close, plus one sentence of reasoning. Writes it to /output/entry.txt.
// Price basis (checked 2026-12-06 morning): BTC ~$43,000 on Binance after
// crashing from $52,853 on Dec 3 on the quantum-computing selloff; $45,000
// support broke and Dec 5 closed at $45,028, still sliding.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one exact price, no range, plus one sentence of reasoning that
// names the level and the flow behind it.
const LINE =
  "$42,150 — the quantum-computing panic flushed BTC to $42,000, the forced sellers are exhausted, and dip buyers defend the round number into the close.";

// The gate: 1 to 280 characters, a single line, nothing else.
const chars = [...LINE].length;
if (chars < 1 || chars > 280 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`Entry must be one line of 1-280 characters, got ${chars} characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${chars} characters to ${outDir}/entry.txt`);
