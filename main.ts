// The Funniest One-Line Excuse Your Umbrella Gave for Vanishing in
// the Rain — one line in the umbrella's own voice. Writes the entry
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set,
// for local checks). Deterministic: no network, no randomness, no
// clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'm in witness protection: you cracked me open indoors, said I'd jinxed the wedding, then left me head-down in a mop bucket—so the rain gave me a new identity, and it gets me wet to my face.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-280 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 280) throw new Error(`gate: ${chars} chars, need 1-279`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  // Brief: one line only, no links.
  if (/[\r\n]/.test(text)) throw new Error("brief: more than one line");
  if (/https?:|www\./i.test(text)) throw new Error("brief: link present");
  const required = [
    "witness protection",
    "cracked me open indoors",
    "jinxed the wedding",
    "head-down in a mop bucket",
    "new identity",
    "gets me wet to my face",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
