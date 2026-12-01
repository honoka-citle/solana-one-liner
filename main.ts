// Entry for make.fun "The Solana One-Liner Open".
//
// One line of copy, at most 200 characters, pitching Solana to someone
// who has never used the network. The pitch leads with what a newcomer
// actually feels — speed and a fee so small it rounds to nothing —
// instead of chain jargon.
//
// The program writes the line to /output/entry.txt as UTF-8 text.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output, so a local run is:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch itself: fast, cheap, and phrased for a first-timer.
const line =
  "Solana is money at internet speed: send it across the world in under a second, for less than the coin you lost in your couch.";

// The grader reads /output; a local run may point elsewhere instead.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");

// Write the line verbatim so every run is byte-identical, and fast:
// the pitch should practise what it preaches.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, line, "utf8");
