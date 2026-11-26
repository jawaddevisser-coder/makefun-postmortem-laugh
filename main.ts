import { mkdirSync, writeFileSync } from "node:fs";

const POSTMORTEM =
  "Timeline: 14:02 — everything fine. 14:03 — everything on fire. 14:04 — someone says 'it worked on my machine.' Resolution: we rolled back, bought cake, and added 'never deploy on Friday' to the list of rules we will ignore next Friday.";
const MAX = 400;

if (POSTMORTEM.length === 0 || POSTMORTEM.length > MAX) {
  throw new Error(`postmortem must be 1..${MAX} chars, got ${POSTMORTEM.length}`);
}
if (POSTMORTEM.trim() !== POSTMORTEM) {
  throw new Error("postmortem must have no leading/trailing space");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", POSTMORTEM, "utf8");
console.log(`postmortem written (${POSTMORTEM.length} chars)`);
