// main.ts — WORDWEAVE's hand-in program (Node 22, standard library only).
// It lays the entry out under /output (or $MAKEFUN_OUTPUT_DIR outside the
// grader): game/ and screenshots/ copied in whole, then dossier.json written
// by the dossier library, byte for byte the way the scorer rebuilds it.
// The output directory itself is never deleted — only its known contents are.

import { buildDossier } from './vendor/makefun-game.ts';
import {
  copyFileSync,
  mkdirSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(from: string, to: string): number {
  mkdirSync(to, { recursive: true });
  let files = 0;
  const entries = readdirSync(from, { withFileTypes: true });
  entries.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  for (const entry of entries) {
    const src = join(from, entry.name);
    const dst = join(to, entry.name);
    if (entry.isDirectory()) {
      files += copyTree(src, dst);
    } else if (entry.isFile()) {
      copyFileSync(src, dst);
      files += 1;
    }
  }
  return files;
}

function clearKnownContents(): void {
  // Only the three things this program owns are removed; the directory
  // itself stays put (the grader mounts it and cannot be deleted).
  rmSync(join(outDir, 'game'), { recursive: true, force: true });
  rmSync(join(outDir, 'screenshots'), { recursive: true, force: true });
  rmSync(join(outDir, 'dossier.json'), { force: true });
  mkdirSync(outDir, { recursive: true });
}

function main(): void {
  clearKnownContents();
  const gameFiles = copyTree(join(repoRoot, 'game'), join(outDir, 'game'));
  const shotFiles = copyTree(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'));
  const dossier = buildDossier(outDir, DOSSIER_CAPS);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  const size = statSync(join(outDir, 'dossier.json')).size;
  if (size === 0) throw new Error('wordweave: dossier.json came out empty, refusing to report success');
  console.log(
    `wordweave: ${gameFiles} game files, ${shotFiles} screenshots -> ${outDir} (dossier.json ${size} bytes)`,
  );
}

main();
