// The Headline From Crypto's Last Day — make.fun entry.
// Writes one newspaper headline (1 line, 64 chars) to /output/entry.txt.
//
// The headline is written as an obituary death notice: the classic
// newspaper form for "the last day" of something, with the darkest
// crypto in-joke as the punchline — the holders in denial, still
// calling a total collapse "just a dip".
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const HEADLINE =
  "CRYPTO, 17, DIES SURROUNDED BY HODLERS INSISTING IT'S JUST A DIP";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, HEADLINE, "utf8");
