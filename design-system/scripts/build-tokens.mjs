// Gera as saídas de token a partir de tokens/*.json.
//   src/assets/sass/_tokens.scss   -> consumido pelo SCSS do Jekyll
//   src/assets/css/tokens.css      -> custom properties para HTML/JS
//   design-system/tokens/resolved.json -> visão achatada, para scripts e revisão

import { writeFileSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { DS, REPO, load } from './shared/tokens.mjs';

const { tokens } = load();
const paths = [...tokens.keys()].sort();

const sources = ['core.json', 'semantic.json', join('themes', 'dark.json')];
const hash = createHash('sha256');
for (const file of sources) hash.update(readFileSync(join(DS, 'tokens', file)));
const sha256 = hash.digest('hex');

const needsQuotes = (s) => !/^[A-Za-z0-9_-]+$/.test(s);
const quote = (s) => (needsQuotes(s) ? `'${s.replace(/'/g, "\\'")}'` : s);

function sassValue(token) {
  const { type, value } = token;
  if (type === 'fontFamily') {
    const list = Array.isArray(value) ? value : [value];
    return `(${list.map(quote).join(', ')})`;
  }
  if (type === 'fontWeight') return String(value);
  if (type === 'color') return String(value);
  return String(value);
}

function cssValue(token) {
  const { type, value } = token;
  if (type === 'fontFamily') {
    const list = Array.isArray(value) ? value : [value];
    return list.map((f) => (/^[A-Za-z-]+$/.test(f) ? f : `"${f}"`)).join(', ');
  }
  return String(value);
}

const cssName = (path) => `--${path.replace(/\./g, '-')}`;

const scss = [
  '// GERADO por design-system/scripts/build-tokens.mjs. NÃO EDITAR À MÃO.',
  '// Fonte: design-system/tokens/*.json. Rode `node design-system/scripts/build-tokens.mjs`.',
  '',
  '$token: (',
  ...paths.map((p) => `  '${p}': ${sassValue(tokens.get(p))},`),
  ');',
  '',
  '@function t($name) {',
  '  @if not map-has-key($token, $name) {',
  "    @error 'Token inexistente: #{$name}';",
  '  }',
  '  @return map-get($token, $name);',
  '}',
  '',
].join('\n');

const css = [
  '/* GERADO por design-system/scripts/build-tokens.mjs. NÃO EDITAR À MÃO. */',
  ':root {',
  ...paths.map((p) => `  ${cssName(p)}: ${cssValue(tokens.get(p))};`),
  '}',
  '',
].join('\n');

const resolved = {
  $description: 'Visão achatada e resolvida dos tokens. Gerado; não editar.',
  $hash: sha256,
  tokens: Object.fromEntries(
    paths.map((p) => {
      const { type, value } = tokens.get(p);
      return [p, { type, value }];
    }),
  ),
};

const outputs = [
  [join(REPO, 'src', 'assets', 'sass', '_tokens.scss'), scss],
  [join(REPO, 'src', 'assets', 'css', 'tokens.css'), css],
  [join(DS, 'tokens', 'resolved.json'), `${JSON.stringify(resolved, null, 2)}\n`],
];

for (const [path, content] of outputs) {
  writeFileSync(path, content);
  console.log(`escrito ${path}`);
}

console.log(`${paths.length} tokens resolvidos (${tokens.size} no grafo).`);
console.log(`sha256: ${sha256}`);
