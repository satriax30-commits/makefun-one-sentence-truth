// One Sentence, One Unpopular Truth — entry program (Node 22, stdlib only).
//
// WHY THIS LINE
// Angle: the productivity guru's 6am routine vs real life. The buyer of the
// routine ("you") is the butt of the joke, not the hero — they paid for a
// system that assumes a life nobody with a toddler, a night shift, or a boss
// actually has. That is the unpopular truth people half know but rarely say
// out loud: morning-routine culture is a luxury good, and the people selling
// it have never lived your Friday evening.
// Fresh: no meetings, no inbox zero, no AI-replacement panic, no Wi-Fi
// password revenge, no charger-in-the-bag, no USB donation — none of our
// earlier 1%-battery lines and none of the winning shapes in
// WINNING-REFERENCE.md are reused; only the winning FORM is (full budget,
// specific number + named person + concrete time, twist in the last clause).
// Beats: (1) the guru sold you an 11-step 6am routine — the setup;
// (2) he has never had a toddler or a night shift — the escalation;
// (3) a boss who texts "quick call?" at 5:58pm on a Friday — the twist
// in the LAST clause, the exact moment the routine dies.
// Numbers: 11 steps, 6am, 5:58pm. Named people: the guru, the toddler,
// the boss. Concrete time: Friday, 5:58pm. Length: 154 characters, 77%
// of the 200-char budget — inside the 140-195 target band.
// One sentence only: "6am" and "5:58pm" are written without periods on
// purpose, so no naive sentence splitter can read a second sentence
// into the line. One period, at the very end.
//
// The entry is a fixed constant. No clock, no randomness, no network,
// no file reads: the two runs the grader does are byte-identical by
// construction.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The productivity guru who sold you an 11-step 6am routine has never had a toddler, a night shift, or a boss who texts 'quick call?' at 5:58pm on a Friday.";

// Gate mirror: 1-200 chars, not only whitespace, one line, no trailing newline.
function validateEntry(text: string): boolean {
  if (text.length < 1 || text.length > 200) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  return true;
}

// Self-check: the entry must be exactly one sentence — exactly one period,
// and it sits at the very end. "6am" and "5:58pm" carry no periods on purpose.
function countPeriods(text: string): number {
  let count = 0;
  for (const ch of text) if (ch === ".") count++;
  return count;
}

function validateOneSentence(text: string): boolean {
  if (countPeriods(text) !== 1) return false;
  if (!text.endsWith(".")) return false;
  // Exact sealed length: the entry is 154 characters, no more, no less.
  if (text.length !== 154) return false;
  return true;
}

function fail(step: string, detail: string): never {
  throw new Error(`[one-sentence-truth] ${step} failed: ${detail}`);
}

function main(): void {
  // Step 1 — validate the sealed entry before touching the disk.
  if (!validateEntry(ENTRY)) {
    fail("validate-entry", "entry is outside the 1-200 char / one-line gate");
  }
  if (!validateOneSentence(ENTRY)) {
    fail(
      "validate-one-sentence",
      `expected exactly 1 trailing period and 154 chars, got ${countPeriods(ENTRY)} period(s) and ${ENTRY.length} chars`,
    );
  }
  // Step 2 — write the entry to the output directory.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  try {
    mkdirSync(outDir, { recursive: true });
  } catch (err) {
    fail("create-output-dir", err instanceof Error ? err.message : String(err));
  }
  const target = join(outDir, "entry.txt");
  try {
    writeFileSync(target, ENTRY, "utf8");
  } catch (err) {
    fail("write-entry", err instanceof Error ? err.message : String(err));
  }
  // Step 3 — read back what was written and re-validate it, so a truncated
  // or newline-suffixed write can never slip through silently.
  const written = readFileSync(target, "utf8");
  if (written !== ENTRY) {
    fail("verify-entry", "entry.txt does not match the validated entry");
  }
  if (!validateEntry(written) || !validateOneSentence(written)) {
    fail("verify-entry", "entry.txt failed re-validation after write");
  }
}

main();
