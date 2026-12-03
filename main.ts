// One Emoji for Your Wallet Today — entry: 🪦 (headstone)
//
// The wallet's mood after a brutal red day in crypto (BTC down ~11-13% in
// 24h): it is not bleeding, not bruised, not "down bad" — it is dead.
// A headstone is the punchline every trader already says out loud
// ("RIP my portfolio") compressed into a single glyph: funny, painfully
// accurate, and instantly understood with zero explanation.
//
// The program writes exactly one emoji — and nothing else — to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single emoji that is the whole entry.
const EMOJI = "🪦";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, EMOJI, "utf8");

// Guard: the entry must be exactly one emoji and nothing else —
// re-read the file and refuse to finish silently if it drifted.
if (readFileSync(outFile, "utf8") !== EMOJI) {
  throw new Error("entry.txt is not exactly the chosen emoji");
}
