// Group-Chat Reply — make.fun entry.
// One line, at most 25 words, written to /output/entry.txt.
// Angle: end the argument by declaring everyone right and tired.
// The voice-note penalty is the real peace treaty here.
// Parliamentary tone makes the pettiness funnier.
// Revised once for rhythm before submitting.
// Submission pass 2026-12-18: motion carried gives a tired group
// chat the ceremony of a parliament that has seen enough.
// Everyone right, everyone tired: nobody loses face, argument ends.
// The voice note is the true enemy of every group chat alive.
// Making it a losing move turns silence into the winning play.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Motion carried: we're all right, we're all tired, and the first person to send a voice note loses.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", { mode: 0o644 });
// Final rhythm pass done 2026-12-18; submitting this version.
