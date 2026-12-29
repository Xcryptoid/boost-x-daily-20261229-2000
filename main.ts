// Boost X Daily, 29 December 2026 round — the POSTS.json courier.
//
// Four quote posts on X carry the actual entry. This program never
// sees them. Its whole assignment is moving one small manifest,
// POSTS.json, from the bot directory into the output directory with
// every byte intact.
//
// Byte-for-byte matters here. The file that gets judged should be the
// file that was checked before submission, so there is deliberately
// no JSON parsing, no pretty-printing, and no newline massaging —
// just a straight copy of the raw bytes.
//
// Both locations are configurable through the environment, which lets
// the same script run in a local checkout and in the judging sandbox:
//   MAKEFUN_BOT_DIR     folder containing POSTS.json  (default /bot)
//   MAKEFUN_OUTPUT_DIR  folder it is copied into      (default /output)
//
// Node 22, standard library only, and no network calls anywhere.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POSTS.json");
const destinationPath = join(outputDir, "POSTS.json");

try {
  if (!existsSync(sourcePath)) {
    console.error(`error: no POSTS.json found at ${sourcePath}`);
    console.error("hint: point MAKEFUN_BOT_DIR at the folder holding POSTS.json");
    process.exit(1);
  }

  // First run in a fresh sandbox: the output folder may not exist
  // yet, so create it (parents included) before copying anything.
  mkdirSync(outputDir, { recursive: true });

  // Raw byte copy — the manifest arrives exactly as it left.
  copyFileSync(sourcePath, destinationPath);

  console.log(`copied ${sourcePath} -> ${destinationPath}`);
} catch (err) {
  const detail = err instanceof Error ? err.message : String(err);
  console.error(`error: could not copy POSTS.json: ${detail}`);
  process.exit(1);
}

// Revision note (placeholder round -> final round):
// POSTS.json ships in this first version holding the four pool-post
// URLs as stand-ins. Once the quote posts are live on X, those
// placeholders get swapped for the real quote-post URLs, in the same
// pool order as the drafts in README.md. The copier needs no change
// for that swap: it carries whatever POSTS.json contains at submit
// time across byte-for-byte, so the judged manifest stays identical
// to the one reviewed locally before submission.
