// THE SALT LEDGER — entry point.
// Copies game/ and screenshots/ into the output directory and writes
// dossier.json with the vendored make.fun game library. Node builtins
// only, no network, and the output directory is never deleted: files
// are written over whatever is already there, byte for byte the same
// on every run.
import { buildDossier } from './vendor/makefun-game.ts';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));

// Output directory: MAKEFUN_OUTPUT_DIR first, OUT_DIR as the fallback,
// and ./output when neither is set (local runs).
function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : join(root, 'output');
}

// Recursively copy a directory tree, creating directories as needed.
// Existing files are overwritten; nothing is removed.
function copyTree(from: string, to: string): number {
  let copied = 0;
  mkdirSync(to, { recursive: true });
  const entries = readdirSync(from, { withFileTypes: true })
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  for (const entry of entries) {
    const src = join(from, entry.name);
    const dst = join(to, entry.name);
    if (entry.isDirectory()) {
      copied += copyTree(src, dst);
    } else if (entry.isFile()) {
      copyFileSync(src, dst);
      copied += 1;
    }
  }
  return copied;
}

function requireDir(path: string, label: string): void {
  if (!existsSync(path) || !statSync(path).isDirectory()) {
    throw new Error(`THE SALT LEDGER: missing ${label} directory at ${path}`);
  }
}

function main(): void {
  const out = outputDir();
  const gameDir = join(root, 'game');
  const shotsDir = join(root, 'screenshots');
  requireDir(gameDir, 'game/');
  requireDir(shotsDir, 'screenshots/');
  mkdirSync(out, { recursive: true });
  const gameFiles = copyTree(gameDir, join(out, 'game'));
  const shotFiles = copyTree(shotsDir, join(out, 'screenshots'));
  const dossier = buildDossier(out, { text_max_bytes: 163840 });
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(
    `THE SALT LEDGER: copied ${gameFiles} game files and ${shotFiles} screenshots ` +
      `to ${out}; dossier.json ${dossier.length} bytes. ` +
      'Every road dissolves behind you.',
  );
}

main();
