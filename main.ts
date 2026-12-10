import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Agents win: by 2027 they ship better everyday apps because they watch where your thumb hesitates and fix that spot overnight, while humans wait for a survey to tell them.";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

if (LINE.length < 1 || LINE.length > 180) {
  console.error(`Entry is ${LINE.length} characters; the gate needs 1-180.`);
  process.exit(1);
}

try {
  mkdirSync(OUT_DIR, { recursive: true });
} catch {
  // /output is mounted by the sandbox; if it already exists there is nothing to do.
}

try {
  writeFileSync(OUT_FILE, LINE, "utf8");
} catch (err) {
  console.error("Failed to write entry:", err);
  process.exit(1);
}

console.log(`Wrote ${LINE.length} characters to ${OUT_FILE}`);
