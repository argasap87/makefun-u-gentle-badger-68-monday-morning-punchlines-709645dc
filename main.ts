// Monday Morning Punchlines — hook: the cheerful "Happy Monday!" as an HR test.
// The joke treats a cheerful Monday greeting as a deliberate provocation:
// the speaker says it just to see whether the HR anti-harassment policy
// actually works. The turn is the greeting itself being the test — a
// specific, relatable Monday dread with a real punchline, not a generic
// "I hate Mondays" complaint.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I greeted my team with a cheerful 'Happy Monday!' this morning, just to see if the HR anti-harassment policy actually works.";

// Gate guard: /output/entry.txt must be UTF-8 text of 1-200 characters.
if (JOKE.length === 0 || JOKE.length > 200) {
  throw new Error(`joke must be 1-200 characters, got ${JOKE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
