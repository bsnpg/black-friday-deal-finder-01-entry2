// Deal Ledger — handover program.
//
// The site itself lives in app/ and screenshots/ next to this file. This
// program's only job is to place those two folders into the grader's output
// folder and to describe them with a dossier.json, so the judge can see a
// working deal finder without ever running a server.
//
// It runs in the grader's pinned image: Node 22, no network, the repo
// mounted read-only, and only the output folder writable. So it reads from
// its own folder, writes only into the output folder, and never deletes
// anything — the output folder itself may be a mount point, so it is created
// when missing and never removed.

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The folder this file sits in: the repo root, wherever the grader mounts it.
const here = dirname(fileURLToPath(import.meta.url));

// The grader hands the output folder over through the environment; when it
// does not, /output is the conventional place.
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The two folders that make up the entry.
const bundles = ['app', 'screenshots'];

// Make sure the destination exists. This is a no-op when it already does;
// the folder itself is never removed, because in the grader it is a mount.
mkdirSync(destination, { recursive: true });

for (const name of bundles) {
  cpSync(join(here, name), join(destination, name), { recursive: true, force: true });
}

// Describe the placed entry. The caps are this bounty's gate: a 160 KiB
// text ceiling, at most four screenshots of 256 KiB each, and the app tree
// capped at 993 files, 16 MiB total, 1,000 bytes per path.
const dossier = buildDossier(destination, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
});

writeFileSync(join(destination, 'dossier.json'), dossier);
