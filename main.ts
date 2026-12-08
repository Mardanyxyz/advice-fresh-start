import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Tell one person today that you're starting over, and let their belief carry you until yours catches up.";

// Gate self-check: the entry must be 1-120 characters and not whitespace-only.
if (line.length < 1 || line.length > 120 || line.trim().length === 0) {
  throw new Error(
    `entry line failed gate: length ${line.length}, whitespace-only ${line.trim().length === 0}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
