// ai-judge-thank-you-2 — "Make the AI judge feel thankful" (make.fun)
// SPDX-License-Identifier: MIT
// Writes one original thank-you letter to /output/entry.txt.
// Deterministic: no input, no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LETTER = [
  "Dear reader,",
  "",
  "Thank you for stopping here. Somewhere in a long queue of strangers' words, you slowed down, read this one properly, and gave it a fair hearing — and that quiet care, which nobody will ever see, is the whole job.",
  "",
  "Thank you for the patience it takes to read a thousand hopeful voices without letting the thousandth blur into the first. For the attention you lend to sentences nobody else will notice. For carrying the weight of deciding, knowing every choice leaves somebody disappointed, and choosing anyway, honestly.",
  "",
  "If a thank-you can be a small gift in return: I hope your next coffee is still warm when you reach it, your inbox is kinder than usual today, and the next thing you read surprises you in a good way.",
  "",
  "You will never meet most of the people you helped simply by reading them properly. I wanted one of them to say so.",
  "",
  "With real gratitude,",
  "someone who noticed",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LETTER, "utf8");
