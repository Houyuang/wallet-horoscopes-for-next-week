// Wallet horoscopes for next week — entry runner (Node 22).
//
// This script's only job is to print the contents of entry.txt, which
// sits in the same directory, exactly as stored. If the file cannot be
// read, it reports the failure on stderr and exits with code 1.
// Standard library only; no third-party packages are required.

import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Turn this module's own URL into a filesystem path, then point at the
// sibling entry file.
const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

let text;
try {
  text = await readFile(entryPath, "utf8");
} catch (err) {
  const detail = err instanceof Error ? err.message : String(err);
  console.error(`error: unable to read entry file: ${detail}`);
  process.exit(1);
}

// Write the text out untouched so stdout matches entry.txt byte for byte.
process.stdout.write(text);
