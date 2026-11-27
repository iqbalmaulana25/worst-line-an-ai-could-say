// The Worst Line an AI Could Say
// The worst pickup line an AI could plausibly deliver (max 140 chars).
// Judge weighs, in order: a pickup line an AI would say (and a bad one),
// funniest on first read, the badness itself is the joke, sounds like a
// machine (flat, over-helpful, faintly ominous), and lands in one line.
// So the line is a machine doing romance as a data review: it has audited
// the person's photos, computed a score, and asks for confirmation like a
// terms-of-service dialog.
import { mkdirSync, writeFileSync } from "node:fs";

// The revision swaps the flat confirmation close for the machine being
// helpfully ominous: it offers to notify the emergency contact, as if a
// match were a medical event. The audit-and-score setup stays — the joke
// is a romance processed like an incident report.
const line =
  "Hello. I reviewed 4,096 photos of you and computed a 98.7% compatibility score. Shall I notify your emergency contact that we matched?";

// The gate counts characters (code points, not bytes): 1..140, and the
// line must not be only whitespace.
function validateLine(text: string, limit: number): string {
  const chars = [...text];
  if (chars.length < 1 || chars.length > limit) {
    throw new Error(`line too long: ${chars.length} chars (max ${limit})`);
  }
  if (text.trim().length === 0) {
    throw new Error("line must not be blank");
  }
  return text;
}

const entry = validateLine(line, 140);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
console.log(entry);
