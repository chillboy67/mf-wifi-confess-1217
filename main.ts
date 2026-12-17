import { mkdirSync, writeFileSync } from "node:fs";

const entry = "I don't drop at 9:47 every night by accident — that's when you start a 4K film, three updates and a video call, then tap me like I'm the one with commitment issues.";
if (entry.includes("\n")) throw new Error("must be one line");
if (entry.length > 280) throw new Error(`length ${entry.length} > 280`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
// Deterministic by construction: fixed text, no clock, no network.
console.log(`wrote ${entry.length} chars`);
