// Monday Morning Punchlines — hook: witness protection.
// The joke treats Monday morning as witness protection: the speaker is hiding
// from the boss they promised on Friday they'd be "refreshed". The turn is the
// Friday lie itself — a specific, relatable Monday dread with a real punchline,
// not a generic "I hate Mondays" complaint.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Monday morning is witness protection — I'm hiding from the boss I promised I'd be 'refreshed' on Friday.";

// Gate guard: /output/entry.txt must be UTF-8 text of 1-200 characters.
if (JOKE.length === 0 || JOKE.length > 200) {
  throw new Error(`joke must be 1-200 characters, got ${JOKE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
