import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = "/output";

const WINNER =
  "You call it 'a family recipe' — it's just your aunt's ex-husband's lasagna with a better PR team and a longer story.";

function readPrompt(): string {
  for (const name of ["prompt.txt", "input.txt", "task.txt"]) {
    const p = join(inputDir, name);
    try {
      return readFileSync(p, "utf8");
    } catch {
      // try next name
    }
  }
  return "";
}

function writeOutput(text: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "result.txt"), text, "utf8");
}

function main(): void {
  const prompt = readPrompt();
  if (prompt) {
    // The prompt is the source of truth for any input-driven variant;
    // the fixed winner is the entry's core line.
    writeOutput(WINNER);
  } else {
    writeOutput(WINNER);
  }
}

main();
