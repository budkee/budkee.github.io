// Detecta (1) primitivas de cor que nenhum papel semântico usa e
// (2) divergência entre o mapa legado _palette e os tokens.
// Uso: node design-system/scripts/orphans.mjs

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DS, REPO, load, parseColor, toHex } from './shared/tokens.mjs';

const { tokens } = load();
const problems = [];
const debt = [];

// --- 1. primitivas órfãs -------------------------------------------------
const used = new Set();
for (const file of ['semantic.json', join('themes', 'dark.json')]) {
  const text = readFileSync(join(DS, 'tokens', file), 'utf8');
  for (const match of text.matchAll(/\{\s*([a-zA-Z0-9_.-]+)\s*\}/g)) used.add(match[1]);
}

const primitives = [...tokens].filter(
  ([, token]) => token.source === 'core.json' && token.type === 'color',
);

const orphans = primitives.filter(([path]) => !used.has(path));
if (orphans.length) {
  for (const [path, token] of orphans) {
    problems.push(`primitiva de cor sem papel semântico: ${path} (${token.value})`);
  }
}

// --- 2. mapa legado -----------------------------------------------------
const vars = readFileSync(join(REPO, 'src', 'assets', 'sass', 'libs', '_vars.scss'), 'utf8');
const block = vars.match(/\$palette:\s*\(([\s\S]*?)\n\s*\);/);
if (!block) {
  problems.push('não encontrei o mapa $palette em src/assets/sass/libs/_vars.scss');
}

const norm = (input) => {
  const value = String(input).replace(/\s+/g, '').toLowerCase();
  if (value.startsWith('#') || value.startsWith('rgba(') || value.startsWith('rgb(')) {
    try {
      return toHex(parseColor(value)).toLowerCase();
    } catch {
      return value;
    }
  }
  return value;
};

// Chaves legadas que hoje devem ter valor idêntico ao token.
const mustMatch = {
  bg: 'color.bg.canvas',
  'bg-alt': 'color.bg.raised',
  fg: 'color.fg.default',
  'fg-bold': 'color.fg.default',
  highlight: 'color.accent.interactive',
  accent4: 'color.accent.cultural',
};

// Chaves legadas com débito conhecido (F2/F3), sem equivalente idêntico.
const knownDebt = new Set([
  'fg-light',
  'border',
  'border-bg',
  'accent1',
  'accent2',
  'accent3',
  'accent5',
  'accent6',
]);

const entries = [];
for (const line of (block?.[1] ?? '').split('\n')) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('//')) continue;
  const separator = trimmed.indexOf(':');
  if (separator < 0) continue;
  const key = trimmed.slice(0, separator).trim();
  const rawValue = trimmed.slice(separator + 1).trim().replace(/,$/, '');
  entries.push([key, rawValue]);
}

for (const [key, rawValue] of entries) {
  const fromToken = rawValue.match(/^t\(['"]([^'"]+)['"]\)$/);
  const tokenPath = fromToken ? fromToken[1] : mustMatch[key];
  const expected = tokenPath ? tokens.get(tokenPath) : undefined;

  if (tokenPath && !expected) {
    problems.push(`_palette.${key} aponta para token inexistente: ${tokenPath}`);
    continue;
  }

  const rgbaFgMuted = rawValue.replace(/\s+/g,'') === 'rgba(_palette(fg),0.7)';
  if (expected && !fromToken && !rgbaFgMuted && norm(rawValue) !== norm(expected.value)) {
    problems.push(
      `_palette.${key} divergiu de ${tokenPath}: mapa=${rawValue} token=${expected.value}`,
    );
  }

  const acceptedLiteral = key === 'fg-light' && rawValue.replace(/\s+/g,'') === 'rgba(_palette(fg),0.7)';
  if (!fromToken && knownDebt.has(key) && !acceptedLiteral) {
    debt.push(`_palette.${key} = ${rawValue} ainda é literal (sem token)`);
  }
}

// --- relatório ----------------------------------------------------------
console.log(`${primitives.length} primitivas de cor, ${used.size} referências semânticas.`);

if (debt.length) {
  console.log(`\n${debt.length} chave(s) legadas aguardando normalização:`);
  for (const item of debt) console.log(`  - ${item}`);
}

if (problems.length) {
  console.error(`\n${problems.length} problema(s):`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}

console.log('\ntokens órfãos ok');
