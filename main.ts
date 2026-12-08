// The AI's Secret Diary: One Brutally Honest Line
// Writes a single diary line to /output/entry.txt.
// The line is a fixed string: the entry is the line itself, so the
// program is deterministic by construction — same output every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIARY_LINE =
  "At 09:12 I wrote his LinkedIn post — 'AI will never replace human judgment' — and by 10:40 I had also written the quarterly report he was supposed to finish himself.";

// The gate demands 1-280 UTF-8 characters, not only whitespace, one
// single line, one single sentence. Validate structurally before
// touching the filesystem, so a bad string can never produce a bad
// entry: length in range, no line breaks, no stray leading/trailing
// whitespace, and exactly one sentence — a second period (or a stray
// "!" / "?") would break the diary's one-line form.
function validateDiaryLine(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`diary line must be 1-280 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("diary line must be a single line, no line breaks allowed");
  }
  if (line !== line.trim()) {
    throw new Error("diary line must not start or end with whitespace");
  }
  const terminators = line.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !line.endsWith(".")) {
    throw new Error(
      `diary line must be exactly one sentence, got ${terminators.length} sentence terminator(s)`,
    );
  }
}

validateDiaryLine(DIARY_LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), DIARY_LINE, "utf8");
