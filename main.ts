/**
 * Entry program for make.fun's
 * "The Funniest 2030 Prediction in One Line" bounty.
 *
 * The harness expects exactly one short text at /output/entry.txt:
 * UTF-8, between 1 and 160 characters, and not only whitespace.
 * This program supplies that text and nothing else.
 */

import { mkdirSync, writeFileSync } from "node:fs";

type Prediction = {
  readonly year: number;
  readonly text: string;
};

const prediction: Prediction = {
  year: 2030,
  text: "In 2030, my AI will attend the meeting, write the summary, and book a follow-up meeting to discuss why nobody read it.",
};

function validate(candidate: Prediction): string {
  const trimmed = candidate.text.trim();
  const length = [...trimmed].length;
  if (length === 0) throw new Error("prediction must not be empty");
  if (length > 160) throw new Error(`prediction is ${length} chars, over the 160 limit`);
  if (trimmed.includes("\n")) throw new Error("prediction must be one line");
  return trimmed;
}

function publish(text: string): void {
  const outputPath = "/output/entry.txt";
  try {
    mkdirSync("/output", { recursive: true });
  } catch {
    // If /output is already mounted by the harness, writing below is enough.
  }
  writeFileSync(outputPath, text, { encoding: "utf8" });
}

const finalLine = validate(prediction);
publish(finalLine);
console.log(finalLine);
console.log(`(${[...finalLine].length} characters, year ${prediction.year})`);
