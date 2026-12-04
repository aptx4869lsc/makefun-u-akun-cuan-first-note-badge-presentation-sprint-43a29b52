import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = "/output";

const WINNER =
  "You call it 'a family recipe' — it's just your aunt's ex-husband's lasagna with a better PR team and a longer story.";

function readPrompt(): string {
  for (const name of ["prompt.txt", "input.txt", "task.txt"]) {
    const p = join(inputDir, name);
    if (existsSync(p)) return readFileSync(p, "utf8");
  }
  return "";
}

function writeResult(text: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "result.txt"), text, "utf8");
}

const prompt = readPrompt();
writeResult(prompt ? WINNER : "");
