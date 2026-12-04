// news-image-20261204 entry program (Node 22, standard library only).
// Copies the pre-rendered front page to /output/entry.png.
// No network access; every run writes identical bytes.
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
mkdirSync('/output', { recursive: true });
copyFileSync(join(here, 'entry.png'), '/output/entry.png');
