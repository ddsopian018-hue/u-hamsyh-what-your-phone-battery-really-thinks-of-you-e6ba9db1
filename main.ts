import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* The battery's final verdict, delivered at 3%. */
const line =
  "3% left, so quickly: Googling 'why am I always tired' at 2:47 a.m. was not a mystery.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
