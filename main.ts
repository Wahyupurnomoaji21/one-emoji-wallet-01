// One Emoji for Your Wallet Today — make.fun program/v1 entry.
//
// The wallet today: BNB dust (~0.00000243), TINY held, nothing to spend.
// The single emoji that says it best is the melting face: the wallet is
// not dead, it is slowly melting away — funny, painful, and instantly
// readable to any trader. This program writes exactly that one emoji
// (plus a trailing newline) to $MAKEFUN_OUTPUT_DIR/entry.txt,
// falling back to /output/entry.txt, and nothing else.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// U+1FAE0 MELTING FACE — the wallet, melting.
const EMOJI = "\u{1FAE0}";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, EMOJI + "\n", "utf8");

// Self-check: the file must hold exactly one emoji plus its newline.
// A single code point is the whole entry; anything else is a bug, so
// fail loudly instead of shipping a bad artifact.
const written = readFileSync(entryPath, "utf8");
const body = written.replace(/\n$/, "");
if (body !== EMOJI || [...body].length !== 1) {
  throw new Error(`entry.txt must hold exactly one emoji, got ${JSON.stringify(written)}`);
}
console.log(`wrote ${entryPath}`);
