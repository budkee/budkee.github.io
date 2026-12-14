// Verifica os pares declarados em tokens/contrast.json. Sai com código 1 se
// algum par ficar abaixo do mínimo. Composição de alfa é considerada.
// Uso: node design-system/scripts/contrast.mjs

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DS, composite, contrast, grade, load, parseColor, toHex } from './shared/tokens.mjs';

const { tokens } = load();
const { pairs } = JSON.parse(readFileSync(join(DS, 'tokens', 'contrast.json'), 'utf8'));

const resolve = (path) => {
  const token = tokens.get(path);
  if (!token) throw new Error(`token inexistente em contrast.json: ${path}`);
  if (token.type !== 'color') throw new Error(`token não é cor: ${path}`);
  return parseColor(token.value);
};

let failures = 0;
const rows = [];

for (const pair of pairs) {
  const fg = resolve(pair.fg);
  const bg = resolve(pair.bg);
  const ratio = contrast(fg, bg);
  const ok = ratio >= pair.min;
  if (!ok) failures += 1;
  rows.push({
    pair: `${pair.fg} / ${pair.bg}`,
    fg: fg.a < 1 ? `${toHex(composite(fg, bg))} (α ${fg.a})` : toHex(fg),
    bg: toHex(bg),
    ratio: ratio.toFixed(2),
    min: pair.min,
    grade: grade(ratio),
    ok,
  });
}

const width = Math.max(...rows.map((row) => row.pair.length));
for (const row of rows) {
  const mark = row.ok ? 'ok  ' : 'FALHA';
  console.log(
    `${mark} ${row.pair.padEnd(width)}  ${row.ratio.padStart(6)}:1  (min ${row.min})  ${row.grade}`,
  );
}

if (failures) {
  console.error(`\n${failures} par(es) reprovado(s).`);
  process.exit(1);
}

console.log('\ncontraste ok');
