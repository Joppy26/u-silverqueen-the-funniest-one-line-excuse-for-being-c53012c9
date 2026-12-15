import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke lands by escalating a tiny, familiar 'one minute' sit into a custody ruling that makes the couch the victor.
const entry = "Sorry I'm late \u2014 I got ready on time, sat down for 'one minute,' and my couch won custody of me for forty.";
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
