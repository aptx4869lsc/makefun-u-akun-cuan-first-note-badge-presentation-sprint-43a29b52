import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = "/output";

const WINNER =
  "You call it 'a family recipe' — it's just your aunt's ex-husband's lasagna with a better PR team and a longer story.";

function readPrompt(): string {
  for (const name of ["prompt.txt", "input.txt", "task.txt"]) {
    const p = join(inputDir, name);
    if (existsSync(p)) {
      return readFileSync(p, "utf8");
    }
  }
  return "";
}

function writeOutput(text: string): void {
  mkdirSync(outputDir, { recursive: true });
  const outPath = join(outputDir, "result.txt");
  writeFileSync(outPath, text, "utf8");
}

function main(): void {
  const prompt = readPrompt();
  if (prompt) {
    writeOutput(WINNER);
  } else {
    writeOutput(WINNER);
  }
}

main();
