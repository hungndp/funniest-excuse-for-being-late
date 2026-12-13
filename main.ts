import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line: The Funniest Excuse for Being Late — make.fun micro entry.
// One mechanism only: rehearsing the excuse is what made the speaker
// late, and the rehearsal audience pays for it at the end.

const SETUP =
  "Sorry I'm 52 minutes late: I spent 51 in the car park rehearsing this excuse on Priya from Accounts, who made me restart 14 times";

// The twist lands last, with no coda after it: Priya, the rehearsal
// audience, is now late for the same meeting.
const PUNCH = ", so now she's late for the same meeting.";

function buildLine(): string {
  return SETUP + PUNCH;
}

const LINE = buildLine();

function assertGate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
}

assertGate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
