import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line: The Funniest Excuse for Being Late — make.fun micro entry.
// One mechanism only: a reversed-over briefcase scatters the contracts,
// and the count comes up exactly one short.

const SETUP =
  "Sorry I'm 52 minutes late: Priya from Accounts reversed over my briefcase at 8:51 and 214 contracts blew across the car park";

// The twist lands last, with no coda after it: 213 caught, and Priya
// is still out there chasing the final contract.
const PUNCH = " — we caught 213, she's still chasing the last one.";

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

const OUTPUT_FILE = "entry.txt";

function writeEntry(line: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUTPUT_FILE), line + "\n", "utf8");
}

function main(): void {
  assertGate(LINE);
  writeEntry(LINE);
}

main();
