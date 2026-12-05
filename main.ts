// Cutest Cat Photo Contest — make.fun entry.
//
// What it does: copies the bundled cat photo (assets/cat.jpg) to
// `$MAKEFUN_OUTPUT_DIR/entry.png`, byte-for-byte, so the run is fully
// deterministic — same bytes on every run, no matter the working directory.
//
// Rules honored:
//   - The asset path is resolved relative to THIS script file
//     (fileURLToPath + dirname), never process.cwd() or a bare relative path.
//   - Writes ONLY into $MAKEFUN_OUTPUT_DIR (default ./output for local runs).
//     Nothing is written into the script's own directory, and the output
//     directory is never deleted — only created (mkdirSync, recursive).

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

function main(): void {
  // Resolve everything relative to this script file, not the cwd.
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const assetPath = join(scriptDir, "assets", "cat.jpg");

  if (!existsSync(assetPath)) {
    throw new Error(`bundled cat asset missing: ${assetPath}`);
  }

  // Output dir comes from the environment; local default is ./output.
  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "./output");
  mkdirSync(outDir, { recursive: true });

  // Deterministic byte copy: read the asset, write it out unchanged.
  const bytes = readFileSync(assetPath);
  const outPath = join(outDir, "entry.png");
  writeFileSync(outPath, bytes);

  console.log(`wrote ${outPath} (${bytes.length} bytes)`);
}

main();
