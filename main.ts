import { mkdirSync, writeFileSync } from "node:fs";
// Revision pass: keep the entry deterministic and within the word gate.

const tagline =
  "Nightshift measures the real x402 agent-payments economy on-chain, and corrects itself in public.";

const wordCount = tagline.trim().split(/\s+/).filter(Boolean).length;
if (wordCount >= 15) {
  throw new Error(`Tagline has ${wordCount} words; it must stay under fifteen.`);
}
if (tagline.length < 1 || tagline.length > 100) {
  throw new Error("Tagline must be between 1 and 100 characters.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tagline, "utf8");
