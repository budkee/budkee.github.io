// Carregador de tokens compartilhado pelos scripts do design system.
// Sem dependências externas.

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const DS = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const REPO = join(DS, '..');

const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));

export function load() {
  const merged = new Map();

  const walk = (node, path, inheritedType, source) => {
    if (node && typeof node === 'object' && '$value' in node) {
      const key = path.join('.');
      merged.set(key, {
        type: node.$type ?? inheritedType,
        value: node.$value,
        description: node.$description ?? merged.get(key)?.description,
        source,
      });
      return;
    }
    const type = node?.$type ?? inheritedType;
    for (const [key, child] of Object.entries(node ?? {})) {
      if (key.startsWith('$')) continue;
      walk(child, [...path, key], type, source);
    }
  };

  for (const file of ['core.json', 'semantic.json', join('themes', 'dark.json')]) {
    walk(readJson(join(DS, 'tokens', file)), [], undefined, file);
  }

  const resolved = new Map();
  const resolveValue = (value, from, seen = []) => {
    if (typeof value !== 'string') return value;
    const alias = value.match(/^\{(.+)\}$/);
    if (!alias) return value;
    const target = alias[1];
    if (seen.includes(target)) {
      throw new Error(`alias circular: ${[...seen, target].join(' -> ')}`);
    }
    const token = merged.get(target);
    if (!token) throw new Error(`alias não resolvido: {${target}} (em ${from})`);
    return resolveValue(token.value, from, [...seen, target]);
  };

  for (const [path, token] of merged) {
    resolved.set(path, { ...token, value: resolveValue(token.value, path) });
  }

  return { tokens: resolved, raw: merged };
}

// --- cor ---------------------------------------------------------------

export function parseColor(input) {
  if (typeof input !== 'string') throw new Error(`cor inválida: ${input}`);
  const s = input.trim().toLowerCase();

  const fn = s.match(/^rgba?\(([^)]+)\)$/);
  if (fn) {
    const parts = fn[1].split(/[,/]/).map((p) => p.trim()).filter(Boolean);
    const [r, g, b] = parts.slice(0, 3).map(Number);
    const a = parts[3] === undefined
      ? 1
      : parts[3].endsWith('%') ? Number(parts[3].slice(0, -1)) / 100 : Number(parts[3]);
    return { r, g, b, a };
  }

  const hex = s.match(/^#([0-9a-f]{3,8})$/);
  if (!hex) throw new Error(`cor não suportada: ${input}`);
  let h = hex[1];
  if (h.length === 3) h = [...h].map((c) => c + c).join('');
  if (h.length === 4) h = [...h].map((c) => c + c).join('');
  if (h.length !== 6 && h.length !== 8) throw new Error(`hex inválido: ${input}`);
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
    a: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1,
  };
}

export const composite = (fg, bg) => ({
  r: fg.r * fg.a + bg.r * (1 - fg.a),
  g: fg.g * fg.a + bg.g * (1 - fg.a),
  b: fg.b * fg.a + bg.b * (1 - fg.a),
  a: 1,
});

const channel = (c) => {
  const v = c / 255;
  return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};

export const luminance = (c) =>
  0.2126 * channel(c.r) + 0.7152 * channel(c.g) + 0.0722 * channel(c.b);

export function contrast(fg, bg) {
  const f = fg.a < 1 ? composite(fg, bg) : fg;
  const [hi, lo] = [luminance(f), luminance(bg)].sort((a, b) => b - a);
  return (hi + 0.05) / (lo + 0.05);
}

export const grade = (ratio) =>
  ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA-grande' : 'FALHA';

export function toHex(c) {
  const part = (n) => Math.round(n).toString(16).padStart(2, '0');
  return `#${part(c.r)}${part(c.g)}${part(c.b)}`;
}
