// main.ts — hand-in program for The Last Light.
// Copies the game and screenshots into the output directory and writes the
// dossier with the kit's buildDossier. Never removes the output directory itself.

import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const repoDir = new URL('.', import.meta.url).pathname.replace(/\/$/, '');
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

function copyTree(src: string, dst: string): void {
  mkdirSync(dst, { recursive: true });
  for (const name of readdirSync(src)) {
    const from = join(src, name);
    const to = join(dst, name);
    if (statSync(from).isDirectory()) copyTree(from, to);
    else copyFileSync(from, to);
  }
}

function readFiles(dir: string, prefix: string, acc: { path: string; bytes: Uint8Array }[]): void {
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    const rel = prefix ? prefix + '/' + name : name;
    if (statSync(full).isDirectory()) readFiles(full, rel, acc);
    else acc.push({ path: rel, bytes: new Uint8Array(readFileSync(full)) });
  }
}

mkdirSync(outDir, { recursive: true });
copyTree(join(repoDir, 'game'), join(outDir, 'game'));
copyTree(join(repoDir, 'screenshots'), join(outDir, 'screenshots'));

const gameFiles: { path: string; bytes: Uint8Array }[] = [];
readFiles(join(repoDir, 'game'), '', gameFiles);

const shotSpec = JSON.parse(readFileSync(join(repoDir, 'shots.json'), 'utf8'));
const screenshots = shotSpec.map((s: { file: string }) => ({
  name: s.file,
  bytes: new Uint8Array(readFileSync(join(repoDir, 'screenshots', s.file))),
}));

const dossier = buildDossier({ gameFiles, screenshots });
writeFileSync(join(outDir, 'dossier.json'), JSON.stringify(dossier));

if (!existsSync(join(outDir, 'game', 'index.html'))) throw new Error('game/index.html missing after copy');
console.log('the-last-light: game + ' + screenshots.length + ' screenshots + dossier written to ' + outDir);
