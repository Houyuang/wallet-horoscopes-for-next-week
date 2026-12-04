// Wallet horoscopes for next week — make.fun entry program.
// Reads the sibling entry.txt and writes its contents to stdout verbatim.

import { dirname, fromFileUrl, join } from "jsr:@std/path@1";

/** Resolve the path to entry.txt sitting next to this script. */
function entryFilePath(): string {
  const scriptDir = dirname(fromFileUrl(import.meta.url));
  return join(scriptDir, "entry.txt");
}

/** Load the entry text, or report the problem and exit non-zero. */
async function loadEntry(): Promise<string> {
  const path = entryFilePath();
  try {
    return await Deno.readTextFile(path);
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    console.error(`error: could not read entry file (${reason})`);
    Deno.exit(1);
  }
}

const entryText = await loadEntry();
await Deno.stdout.write(new TextEncoder().encode(entryText));
