import { mkdirSync, writeFileSync } from "node:fs";

// The entry line. Keep this string byte-for-byte: the grader compares
// /output/entry.txt against the committed output.
const ENTRY_TEXT = "They treat a $2 one-liner like a Series A, then write a postmortem explaining why the judge clearly never understood the vision.";

// The grading sandbox mounts /output as a mount point, so we only create
// the directory (never remove it) and write the fixed entry into it.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY_TEXT, "utf8");
