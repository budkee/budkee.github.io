// Verifica se o gate está válido para o estado atual dos tokens.
// Sai com código 1 se o gate estiver desatualizado, reprovado ou ausente.
// Uso: node design-system/scripts/gate.mjs [artifact]
//   artifact default: tokens

import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { DS } from './shared/tokens.mjs';

const wanted = process.argv[2] ?? 'tokens';
const safe = wanted.replaceAll('/', '.');
const candidates = [
  join(DS, '.state', `gate.${safe}.json`),
  join(DS, '.state', 'gate.json'),
];
const gatePath = candidates.find((p) => existsSync(p));

if (!gatePath) {
  console.error(`gate ausente para "${wanted}". Esperado: ${candidates[0]}`);
  process.exit(1);
}

const gate = JSON.parse(readFileSync(gatePath, 'utf8'));
const resolved = JSON.parse(readFileSync(join(DS, 'tokens', 'resolved.json'), 'utf8'));
const problems = [];

if (gate.artifact !== wanted) {
  problems.push(`gate é de "${gate.artifact}", não de "${wanted}"`);
}

if (gate.tokens_sha256 !== resolved.$hash) {
  problems.push('tokens mudaram depois da última revisão (hash divergente)');
}

const { blocker = 0, major = 0, minor = 0 } = gate.findings ?? {};
if (blocker > 0) problems.push(`${blocker} blocker(s) aberto(s)`);
if (major > 0) problems.push(`${major} major aberto(s)`);
if (gate.pass !== true) problems.push('gate não aprovado (pass != true)');

if (problems.length) {
  console.error(`gate REPROVADO para "${wanted}":`);
  for (const problem of problems) console.error(`  - ${problem}`);
  if (gate.reviewed_by) console.error(`  revisado por: ${gate.reviewed_by}`);
  process.exit(1);
}

console.log(`gate ok para "${wanted}" (${minor} minor, hash ${resolved.$hash.slice(0, 12)}…)`);
