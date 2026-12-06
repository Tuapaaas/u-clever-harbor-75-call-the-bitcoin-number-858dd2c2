import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Call for 00:00 UTC on 8 December 2026 (07:00 WIB, Tue 8 Dec).
// Live context at build time (Sun 6 Dec ~10:35 WIB): BTC ~$43,400 after a
// violent crash — Dec 3 close $52,853, Dec 4 close $45,500, Dec 5 low
// ~$40,833. Thesis: breakdown, not bounce — the $42,000 shelf failed
// twice, ETF redemptions ($1.25B in two days) keep forcing spot sales,
// and quantum fears plus thin Sunday books drag price back to the low.
const PRICE_USD = 41450;

const ENTRY_TEXT =
  "Bitcoin trades at $41,450 on 8 December 2026. " +
  "The $42,000 shelf already broke twice, spot ETFs bled $1.25B in two days with IBIT shedding $528M on Dec 4, and quantum fears plus thin Sunday liquidity drag sellers to retest the Dec 5 low near $40,833.";

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY_TEXT, "utf8");
  console.log(`Wrote ${target} (${ENTRY_TEXT.length} chars)`);
  console.log(ENTRY_TEXT);
}

main();
