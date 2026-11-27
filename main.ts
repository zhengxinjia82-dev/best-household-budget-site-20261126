// Home Ledger entry program (Node 22, standard library only).
//
// What it does: takes this repository's app/ (the static site) and screenshots/
// (four real browser renders) and hands them in by writing them to the output
// directory together with /output/dossier.json — the judge's summary of the site,
// built with the vendored make.fun library. The library file itself is the kit's
// copy, untouched, because the scorer rebuilds the dossier with its own copy and
// compares the two byte for byte.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader MAKEFUN_OUTPUT_DIR is unset and the output directory is /output.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

function fail(message) {
  throw new Error(`Home Ledger hand-in failed: ${message}`);
}

function checkPresent(relativePath) {
  const full = join(repoRoot, relativePath);
  if (!existsSync(full)) fail(`missing ${relativePath}`);
  return full;
}

// The site and its screenshots are the entry; refuse to hand in a half-built repo.
const appDir = checkPresent('app');
const shotsDir = checkPresent('screenshots');
const indexFile = join(appDir, 'index.html');
if (!existsSync(indexFile) || !statSync(indexFile).isFile()) fail('app/index.html is not a file');
const shotNames = readdirSync(shotsDir).filter((name) => !name.startsWith('.'));
if (shotNames.length < 3 || shotNames.length > 4) fail(`expected 3 or 4 screenshots, found ${shotNames.length}`);

mkdirSync(outputDir, { recursive: true });
mkdirSync(join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
cpSync(appDir, join(outputDir, 'app'), { recursive: true });
cpSync(shotsDir, join(outputDir, 'screenshots'), { recursive: true });

// buildDossier reads the copied app/ and screenshots/ and writes the dossier the
// judge reads. Caps mirror the gate: at most 4 screenshots of 256 KiB, at most
// 993 entries / 16 MiB in app/, dossier text capped at 160 KiB.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log(`Home Ledger handed in: ${shotNames.length} screenshots, dossier ${dossier.length} bytes -> ${outputDir}`);
