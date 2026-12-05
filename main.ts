// Rapid BTC Call Sprint — one line, at most 160 characters.
// Call: relief reclaim after the crash flush. BTC printed $44,359 after a
// -14% day into Fear & Greed 9; forced sellers look spent, and thin
// weekend books (no US session) turn short covering into the bid, taking
// price back above the $46,000 breakdown level by Monday.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "BTC reclaims $46,000 by Monday: a -14% flush to $44,359 at Fear & Greed 9 " +
  "spent the forced sellers, so thin weekend books turn short covering into the bid.";

// Gate self-checks, one assertion per cap so a failure names what broke:
// 1-160 characters (counted in code points, as the gate counts), not only
// white space, a single line, and the committed level + timeframe present.
const chars = [...line].length;
if (chars < 1) throw new Error("line is empty, gate minimum is 1 character");
if (chars > 160) throw new Error(`line is ${chars} chars, gate maximum is 160`);
if (line.trim().length === 0) throw new Error("line is only white space");
if (/[\r\n]/.test(line)) throw new Error("line must be a single line");
if (!/\$[\d,]+/.test(line)) throw new Error("line must name a price level");
if (!/\bMonday\b/.test(line)) throw new Error("line must name its timeframe");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${chars} chars): ${line}`);
