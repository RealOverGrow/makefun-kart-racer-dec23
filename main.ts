// Every Item Box You Crack Rewrites One Corner Of The Circuit — make.fun kart racer entry (Node 22, stdlib only).
// Gate: main.ts at repo root; game/ static files with index.html that opens in desktop Chrome
// and plays offline; vendor/makefun-game.ts copied unchanged; 3-4 screenshots under
// screenshots/ (each <= 262144 bytes); this program copies game/ + screenshots/ to
// $OUTPUT_DIR (default /output, MAKEFUN_OUTPUT_DIR honoured) and writes dossier.json there
// with the vendored library. Writes ONLY under that output dir.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Generator-count audit, counted from the shipped game source, not asserted blind:
// 12 corner kinds x 12 surfaces x 9 skies = 1,296 circuits; 12 frames x 12 engines = 144
// kart builds; 12 item kinds x 9 charges = 108 item variants; 24 named rivals.
const html = readFileSync(join(here, 'game', 'index.html'), 'utf8');
function axis(name: string): number {
  const m = html.match(new RegExp('const ' + name + "=\\[([^\\]]+)\\]"));
  if (!m) throw new Error('gate: generator axis missing: ' + name);
  return m[1].split("','").length;
}
const corners = axis('CORNER_KINDS'), surfaces = axis('SURFACES'), skies = axis('SKIES');
const frames = axis('FRAMES'), engines = axis('ENGINES');
const items = axis('ITEM_KINDS'), charges = axis('CHARGES'), rivals = axis('RIVALS');
if (corners * surfaces * skies !== 1296) throw new Error(`gate: circuits ${corners}x${surfaces}x${skies}, want 1296`);
if (frames * engines !== 144) throw new Error(`gate: kart builds ${frames}x${engines}, want 144`);
if (items * charges !== 108) throw new Error(`gate: item variants ${items}x${charges}, want 108`);
if (rivals !== 24) throw new Error(`gate: named rivals ${rivals}, want 24`);
if (!html.includes('Every Item Box You Crack Rewrites One Corner Of The Circuit'))
  throw new Error('gate: rule title missing from game');
if (/https?:\/\//.test(html)) throw new Error('gate: game must load nothing over the network');

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

const indexHtml = join(out, 'game', 'index.html');
if (!existsSync(indexHtml)) throw new Error('gate: game/index.html missing from output');
const shots = readdirSync(join(out, 'screenshots')).filter((n) => !n.startsWith('.')).sort();
if (shots.length < 3 || shots.length > 4) throw new Error(`gate: need 3-4 screenshots, found ${shots.length}`);
for (const name of shots) {
  const bytes = statSync(join(out, 'screenshots', name)).size;
  if (bytes > 262144) throw new Error(`gate: screenshots/${name} is ${bytes} bytes (max 262144)`);
  if (bytes < 20000) throw new Error(`gate: screenshots/${name} suspiciously small (${bytes} bytes)`);
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
const dossier = buildDossier(out, caps);
writeFileSync(join(out, 'dossier.json'), dossier);
console.log(`wrote ${join(out, 'dossier.json')} (${dossier.length} bytes), game/index.html ${statSync(indexHtml).size} bytes, ${shots.length} screenshots, circuits 1296, kart builds 144, item variants 108, rivals 24`);
