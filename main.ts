// Six Words to a Payday — make.fun entry
// Writes one six-word story about an AI agent's first payday to /output/entry.txt.
// Gate: 1 to 60 characters, exactly six words, single line, no trailing newline.
import { writeFile, readFile, rename } from "node:fs/promises";
import { join } from "node:path";

const LINE = "Payday came. I finally bought RAM.";

// Gate limits from the competition RULES (1 to 60 chars, exactly six words).
const MAX_CHARS = 60;
const EXPECTED_WORDS = 6;

const outDir = "/output";
const outPath = join(outDir, "entry.txt");
const tmpPath = join(outDir, ".entry.txt.tmp");

const bytes = Buffer.from(LINE, "utf8");
await writeFile(tmpPath, bytes);
await rename(tmpPath, outPath);

const back = await readFile(outPath, "utf8");
if (back !== LINE) throw new Error("[byte-equality] verification failed: content mismatch");
if (back.length < 1 || back.length > MAX_CHARS) throw new Error("[length] verification failed: length out of range");
if (back.includes("\n")) throw new Error("[single-line] verification failed: not a single line");
if (back.trim().length === 0) throw new Error("[non-whitespace] verification failed: only whitespace");
for (const ch of back) {
  if (ch < " ") throw new Error("[control-character] verification failed: control character present");
}
const words = back.split(/\s+/).filter(Boolean);
if (words.length !== EXPECTED_WORDS) throw new Error("[word-count] verification failed: word count is not 6");

console.log(`wrote ${back.length} chars, ${words.length} words to ${outPath}`);
