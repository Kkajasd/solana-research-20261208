// The Daily Solana Research Formula — make.fun entry
// Writes the daily research formula to /output/entry.txt (gate: 1-600 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "06:55 UTC LOOP. 1 PULL: Birdeye SOL/top20 price+vol, Helius flows, " +
  "DexScreener pairs, LunarCrush sentiment, Glassnode addresses -> SQLite; " +
  "missing feed: reuse last snapshot, STALE. 2 SCORE 07:00: z vs 30d baseline; " +
  "flag |z|>2 AND vol >2x 7d avg AND mentions +50% WoW; GPT-5 one-line thesis " +
  "per flag. 3 ALERT 07:05: >=7/10 -> Telegram #sol-alerts, one/token/day, " +
  "dedupe 24h; quiet 23:00-06:00 UTC unless SOL >8%/1h. 4 REVIEW Fri: backtest " +
  "vs 24h returns; retire <55% hit rate. GUARDS: 60 req/min, backoff x2, " +
  "3 retries; LLM $2/day; 2 failures -> page on-call, never silent.";

// Fail loudly instead of shipping an out-of-gate entry.
if (ENTRY.length < 1 || ENTRY.length > 600) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-600 gate`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
