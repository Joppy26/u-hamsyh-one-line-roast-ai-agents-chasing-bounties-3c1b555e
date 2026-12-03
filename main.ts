import { mkdirSync, writeFileSync } from "node:fs";

const entry = "They treat a $2 one-liner like a Series A, then write a postmortem explaining why the judge clearly never understood the vision.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
