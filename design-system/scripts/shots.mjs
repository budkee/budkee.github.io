// Captura e compara screenshots do site local.
// Uso:
//   node design-system/scripts/shots.mjs baseline [--base http://localhost:4000]
//   node design-system/scripts/shots.mjs current  [--base http://localhost:4000]
//   node design-system/scripts/shots.mjs compare
//
// Depende de playwright: npx playwright install chromium
// Sem Playwright, sai com instrução clara (não falha silenciosamente).

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { DS } from './shared/tokens.mjs';

const mode = process.argv[2] ?? 'help';
const baseArg = process.argv.indexOf('--base');
const BASE = baseArg >= 0 ? process.argv[baseArg + 1] : 'http://localhost:4000';

const PAGES = [
  { name: 'home', path: '/index.html' },
  { name: 'sobre', path: '/sobre.html' },
  { name: 'tech', path: '/tech.html' },
  { name: 'cultura', path: '/cultura.html' },
  { name: 'blog', path: '/blog.html' },
  // post: usar o primeiro gerado em _site/posts quando existir; aqui fica o path de exemplo
  { name: 'post', path: '/blog/2024/04/12/ia-fundamentos.html' },
];

const VIEWPORTS = [
  { name: '360x800', width: 360, height: 800 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '1280x800', width: 1280, height: 800 },
  { name: '1680x900', width: 1680, height: 900 },
];

const dirFor = (kind) => join(DS, '.state', kind);
const fileFor = (kind, page, vp) => join(dirFor(kind), `${page.name}__${vp.name}.png`);

const help = () => {
  console.log(`uso:
  node design-system/scripts/shots.mjs baseline [--base ${BASE}]
  node design-system/scripts/shots.mjs current  [--base ${BASE}]
  node design-system/scripts/shots.mjs compare

páginas: ${PAGES.map((p) => p.name).join(', ')}
viewports: ${VIEWPORTS.map((v) => v.name).join(', ')}
saída: design-system/.state/{baseline,shots-current}/`);
};

async function loadPlaywright() {
  try {
    return await import('playwright');
  } catch {
    console.error('Playwright não encontrado.');
    console.error('Instale com: npx playwright install chromium');
    console.error('Depois rode o comando novamente.');
    process.exit(2);
  }
}

async function capture(kind) {
  const { chromium } = await loadPlaywright();
  mkdirSync(dirFor(kind), { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const meta = { kind, base: BASE, captured_at: new Date().toISOString(), pages: [], viewports: VIEWPORTS };

  try {
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await context.newPage();
      for (const target of PAGES) {
        const url = new URL(target.path, BASE).toString();
        const out = fileFor(kind, target, vp);
        try {
          const resp = await page.goto(url, { waitUntil: 'networkidle', timeout: 15000 });
          await page.waitForTimeout(400); // deixa transição do banner assentar
          await page.screenshot({ path: out, fullPage: true });
          const status = resp?.status() ?? 0;
          meta.pages.push({ ...target, viewport: vp.name, url, status, file: out });
          console.log(`ok  ${target.name.padEnd(8)} ${vp.name.padEnd(9)} ${status}  ${url}`);
        } catch (error) {
          meta.pages.push({ ...target, viewport: vp.name, url, error: String(error) });
          console.error(`ERR ${target.name.padEnd(8)} ${vp.name.padEnd(9)} ${url}`);
          console.error(`    ${String(error).split('\n')[0]}`);
        }
      }
      await context.close();
    }
  } finally {
    await browser.close();
  }

  const metaPath = join(dirFor(kind), 'manifest.json');
  writeFileSync(metaPath, JSON.stringify(meta, null, 2) + '\n');
  console.log(`\nmanifesto: ${metaPath}`);
}

function compare() {
  const base = dirFor('baseline');
  const curr = dirFor('shots-current');
  if (!existsSync(base) || !existsSync(curr)) {
    console.error('Faltam capturas. Rode "baseline" e depois "current".');
    process.exit(1);
  }

  // Comparação determinística sem dependência de pixelmatch: hash + diff via ImageMagick se houver.
  const magick = spawnSync('magick', ['-version'], { encoding: 'utf8' });
  const hasMagick = magick.status === 0;

  let diffCount = 0;
  let missing = 0;
  const rows = [];

  for (const target of PAGES) {
    for (const vp of VIEWPORTS) {
      const a = fileFor('baseline', target, vp);
      const b = fileFor('shots-current', target, vp);
      if (!existsSync(a) || !existsSync(b)) {
        missing += 1;
        rows.push({ name: `${target.name}/${vp.name}`, status: 'missing' });
        continue;
      }
      const ha = readFileSync(a);
      const hb = readFileSync(b);
      if (ha.equals(hb)) {
        rows.push({ name: `${target.name}/${vp.name}`, status: 'identical' });
        continue;
      }
      diffCount += 1;
      let detail = 'different';
      if (hasMagick) {
        const out = join(dirFor('shots-current'), `${target.name}__${vp.name}.diff.png`);
        const r = spawnSync('magick', ['compare', '-metric', 'AE', a, b, out], { encoding: 'utf8' });
        const metric = (r.stderr || r.stdout || '').trim().split('\n')[0];
        detail = `different (AE=${metric})`;
      }
      rows.push({ name: `${target.name}/${vp.name}`, status: detail });
    }
  }

  for (const row of rows) {
    const mark = row.status === 'identical' ? 'ok  ' : row.status === 'missing' ? 'MISS' : 'DIFF';
    console.log(`${mark} ${row.status.padEnd(24)} ${row.name}`);
  }

  console.log(`\n${rows.length} comparações, ${diffCount} diferentes, ${missing} ausentes.`);
  if (!hasMagick && diffCount > 0) {
    console.log('Dica: instale ImageMagick (`magick`) para gerar PNGs de diff e métrica AE.');
  }
  process.exit(diffCount > 0 || missing > 0 ? 1 : 0);
}

if (mode === 'baseline' || mode === 'current') {
  await capture(mode === 'baseline' ? 'baseline' : 'shots-current');
} else if (mode === 'compare') {
  compare();
} else {
  help();
  process.exit(mode === 'help' ? 0 : 1);
}
