// Deal Ledger — handover script.
//
// This program hands the finished site to the grader. It copies the two
// directories that make up the entry (the site itself and its screenshots)
// into the output directory, then asks the kit's dossier library to
// describe that output directory and saves the description as dossier.json.
//
// It runs on the Node standard library only: no network, no subprocesses,
// no wall clock, so two runs over the same repository produce the same
// output byte for byte.

import { buildDossier as describeEntry } from './vendor/makefun-frontend.ts';
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The repository root is the folder holding this file, so the program works
// no matter which directory the grader starts it from.
const repoRoot = dirname(fileURLToPath(import.meta.url));

// The grader hands us /output; outside the grader MAKEFUN_OUTPUT_DIR
// stands in for it (see the competition's RULES.txt).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Start from a clean output directory so nothing from an earlier run can
// leak into this one.
if (existsSync(outDir)) rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

// Hand in the site and its screenshots, exactly as they sit in the repo.
for (const folder of ['app', 'screenshots']) {
  cpSync(join(repoRoot, folder), join(outDir, folder), { recursive: true });
}

// The caps are the bounty's own gate caps: the dossier text holds at most
// 160 KiB, screenshots are at most 4 of 256 KiB each, and app/ holds at most
// 993 entries totalling 16 MiB with paths of at most 1000 bytes.
const gateCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
};

const dossier = describeEntry(outDir, gateCaps);
writeFileSync(join(outDir, 'dossier.json'), dossier);
