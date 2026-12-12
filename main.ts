// The Copper Cisterns — hand-in program (Node 22, standard library only).
//
// The game itself is the static site under game/ (one self-contained
// index.html, no network, keyboard and mouse). This program copies game/
// and screenshots/ from beside itself into the output directory and writes
// dossier.json there with buildDossier from the vendored make.fun library,
// under the same caps the scorer applies. In the grader the output is
// /output; locally MAKEFUN_OUTPUT_DIR stands in for it:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Both grader runs write the same bytes: the copy is a plain file copy and
// buildDossier is deterministic for a given game/ and screenshots/.

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";
import type { DossierCaps } from "./vendor/makefun-game.ts";

const repoDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The bounty's caps: dossier text, at most 4 screenshots of 256 KiB each,
// and the game tree bounds that share /output's own entry budget.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(repoDir, name);
  if (!existsSync(from)) {
    console.error(`main.ts: ${name}/ is missing beside main.ts`);
    process.exitCode = 1;
    return;
  }
  cpSync(from, join(outputDir, name), { recursive: true });
}

if (!existsSync(join(repoDir, "game", "index.html"))) {
  console.error("main.ts: game/index.html is missing — there is no game to hand in");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyTree("game");
mkdirSync(join(outputDir, "screenshots"), { recursive: true });
copyTree("screenshots");

if (process.exitCode !== 1) {
  try {
    const dossier = buildDossier(outputDir, caps);
    writeFileSync(join(outputDir, "dossier.json"), dossier);
    const shots = readdirSync(join(outputDir, "screenshots"))
      .filter((name) => !name.startsWith("."))
      .sort();
    console.log(
      `main.ts: wrote game/, screenshots/ (${shots.join(", ")}) and dossier.json ` +
        `(${dossier.length} bytes) to ${outputDir}`,
    );
  } catch (err) {
    if (err instanceof DossierError) {
      // Locally this is where a refused entry explains itself; the grader
      // keeps a run's output, so make the reason impossible to miss here.
      console.error(`main.ts: buildDossier refused this entry: ${err.message}`);
      if (err.limit) console.error(`main.ts: the cap it broke is ${err.limit}`);
      process.exitCode = 1;
    } else {
      throw err;
    }
  }
}
