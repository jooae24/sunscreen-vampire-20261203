// sunscreen-vampire-20261203: the one line that sells sunscreen to a vampire.
// Gate: 1-199 characters, one line; sunscreen and vampire both unmistakable.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 199;
const ENTRY =
  "You've survived centuries, Count — don't let one sunny Tuesday finish what stakes couldn't. SPF 100: immortality, now with brunch.";

const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > LIMIT) {
  throw new Error(`entry is ${chars} chars, over the ${LIMIT} limit`);
}
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
// A doubled space reads as a typo, not a sales pitch.
if (/  /.test(ENTRY)) throw new Error("entry has a doubled space");
// The brief demands a sale: the line must give the vampire a reason to buy.
if (!/buy|immortality|brunch|survived/i.test(ENTRY)) {
  throw new Error("entry should give the vampire a reason to buy");
}
if (!/SPF/i.test(ENTRY) || !/Count/i.test(ENTRY)) {
  // The brief demands sunscreen sold to a vampire: both must be unmistakable.
  throw new Error("entry must name both the sunscreen and the vampire");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`OK: ${chars}/${LIMIT} chars written to ${join(outDir, "entry.txt")}`);
