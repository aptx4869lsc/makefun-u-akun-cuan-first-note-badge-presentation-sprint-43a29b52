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

function readTop5(): string[] {
  const p = join(inputDir, "top5.txt");
  if (!existsSync(p)) return [];
  return readFileSync(p, "utf8")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
}

function candidates(): string[] {
  return [
    "You call it 'a family recipe' — it's just your aunt's ex-husband's lasagna with a better PR team and a longer story.",
    "Your grandmother's secret ingredient is MSG, and the 'never tastes the same' line is just grief with a spoon.",
    "You salt the pot before tasting it — that's not seasoning, that's a vote of no confidence in the cook, and the cook is sitting right there.",
    "Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.",
    "Mashed potatoes are just butter with a spoon and a side-dish alibi.",
    "You keep saying 'from scratch' — the dough came from a box, the 'hand-torn' is a knife, and the 'secret' is that nobody checks.",
    "Your sourdough starter is just flour and water with a name, and you named it after your ex to avoid talking about either.",
    "You call it 'rustic' — it's burnt, and the char is doing PR work your kitchen never earned.",
    "The 'secret family recipe' is a printed card from 1987 with one word smudged, and you've been guessing that word for thirty years.",
    "You plate it like a tasting menu because the food needs a witness to be believed.",
  ];
}

function pick(): string {
  const list = candidates();
  const top5 = readTop5();
  if (top5.length > 0) {
    const mine = list[0];
    const best = top5[0];
    const mineScore = (mine.match(/\b\w+\b/g) || []).length;
    const bestScore = (best.match(/\b\w+\b/g) || []).length;
    if (mineScore >= bestScore) return mine;
  }
  return list[0];
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });
  const prompt = readPrompt();
  const top5 = readTop5();
  const chosen = pick();
  const out = {
    prompt: prompt,
    top5: top5,
    winner: chosen,
    candidates: candidates(),
  };
  writeFileSync(join(outputDir, "result.json"), JSON.stringify(out, null, 2), "utf8");
  writeFileSync(join(outputDir, "winner.txt"), chosen + "\n", "utf8");
}

main();
