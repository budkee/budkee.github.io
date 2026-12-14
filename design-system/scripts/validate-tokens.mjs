// Valida schema e integridade dos tokens. Sai com código 1 em qualquer erro.
// Uso: node design-system/scripts/validate-tokens.mjs

import { load, parseColor } from './shared/tokens.mjs';

const { tokens } = load();
const errors = [];
const warnings = [];

const TYPES = new Set(['color', 'fontFamily', 'fontWeight', 'dimension', 'duration', 'number']);

for (const [path, token] of tokens) {
  if (!token.type) errors.push(`sem $type: ${path}`);
  else if (!TYPES.has(token.type)) errors.push(`$type desconhecido "${token.type}": ${path}`);

  if (token.value === undefined || token.value === null || token.value === '') {
    errors.push(`sem $value: ${path}`);
    continue;
  }

  if (token.type === 'color') {
    try {
      parseColor(token.value);
    } catch (error) {
      errors.push(`${path}: ${error.message}`);
    }
  }

  if (token.type === 'dimension' && !/^-?\d*\.?\d+(px|rem|em|%)$/.test(String(token.value))) {
    errors.push(`dimension inválida "${token.value}": ${path}`);
  }

  if (token.type === 'duration' && !/^\d*\.?\d+m?s$/.test(String(token.value))) {
    errors.push(`duration inválida "${token.value}": ${path}`);
  }

  if (token.description === undefined && path.startsWith('color.')) {
    warnings.push(`cor sem $description: ${path}`);
  }
}

console.log(`${tokens.size} tokens verificados.`);
for (const warning of warnings) console.log(`  aviso: ${warning}`);

if (errors.length) {
  console.error(`\n${errors.length} erro(s):`);
  for (const error of errors) console.error(`  ${error}`);
  process.exit(1);
}

console.log('schema ok');
