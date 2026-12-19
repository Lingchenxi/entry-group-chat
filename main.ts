// Group Chat, evening rewrite after round two placed low.
// Every argument has one phrase that pours petrol on it.
// Naming that phrase gives the whole chat a shared villain.
// Reading it aloud turns keyboard courage into theatre.
// A disappointed mum is the one voice nobody can out-argue.
// The penalty is public, instant, and impossible to appeal.
// Nobody wants their own smugness performed back at them.
// The rule ends the fight by making escalation embarrassing.
// It also lets everyone laugh at the same familiar person.
// Group chats run on tone that text refuses to carry.
// Forcing the tone into the open is the whole trick.
// One rule, one phrase, one borrowed maternal sigh.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "New rule: whoever says 'per my last message' has to read it aloud in their mum's disappointed voice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", { mode: 0o644 });
// Evening revision counted: eighteen words, one enforceable rule.
// The mum voice does all the sentencing by itself.
// Nobody types that phrase again after hearing it performed.
// Submitting the disappointed-voice version tonight.
