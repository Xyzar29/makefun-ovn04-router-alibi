// The Router's Alibi — a make.fun one-liner entry.
//
// The program writes a single comedic line, spoken in the voice of a WiFi
// router explaining why it dropped the connection at exactly the wrong
// moment, to <output-dir>/entry.txt. The output directory comes from
// MAKEFUN_OUTPUT_DIR when the grader sets it, and defaults to /output.
//
// The line is a fixed string: the joke is the artifact, and the program's
// job is only to deliver it intact, as UTF-8, within the 140-character cap.
// The line below is 134 characters, so it clears the gate with room to spare,
// and it is written with no trailing newline so the file holds exactly the
// line the judge reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I dropped you mid-boss-fight because the smart fridge told me you’d been online 14 hours straight and, frankly, I’m worried about you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
