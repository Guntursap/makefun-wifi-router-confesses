import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I die at 11:47 PM because your neighbor's baby monitor and I are in a custody battle over channel 6, and tonight was her weekend.";

function validate(text: string): void {
  if (!text || text.trim() !== text) {
    throw new Error("Entry must be non-empty without leading or trailing whitespace.");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Entry must be exactly one line.");
  }
  if (/[\u0000-\u001f\u007f]/.test(text) || / {2,}/.test(text)) {
    throw new Error("Entry must not contain control characters or repeated spaces.");
  }
  if (text.length > 140) {
    throw new Error(`Entry must be at most 140 characters, got ${text.length}.`);
  }
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("Entry must be exactly one sentence ending in ., !, or ?.");
  }
}

validate(entry);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
