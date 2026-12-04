import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "A goose claimed my driveway as its territory and I had to negotiate my release.";

function main(): void {
  // Gate guard: the entry must be one non-blank line of 1-120 characters.
  if (!LINE || LINE.length < 1 || LINE.length > 120 || LINE.includes("\n")) {
    throw new Error(`entry line fails the gate: ${LINE.length} chars`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE + "\n", { encoding: "utf8", mode: 0o644 });
  // writeFileSync's mode is masked by the process umask, so force 0644
  // on the FILE (never chmod the output directory itself).
  chmodSync(target, 0o644);
}

main();
