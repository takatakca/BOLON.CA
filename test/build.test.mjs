import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
execFileSync('node', [join(root, 'scripts/build.mjs')], { stdio: 'pipe' });
const html = readFileSync(join(root, 'dist/index.html'), 'utf8');
const data = JSON.parse(readFileSync(join(root, 'data/brand.json'), 'utf8'));

test('téléphone canonique partout', () => {
  assert.ok(html.includes('450-999-4999'));
  assert.ok(!html.includes('450-999-3999'), 'numéro fautif connu');
});

test('emplacements non publiés absents', () => {
  const hidden = data.locations.filter((l) => !l.publish);
  for (const l of hidden) assert.ok(!html.includes(l.street), `${l.id} ne doit pas être publié`);
});

test('adresses et codes postaux du maître', () => {
  assert.ok(html.includes('5839 rue Jean-Talon E') && html.includes('H1S 1M4'));
  assert.ok(html.includes('6280 av. Somerled') && html.includes('H3X 2B6'));
});

test('horaire général 11 h – 23 h, pas d’exception PPP, pas de 24/7', () => {
  assert.ok(html.includes('11 h – 23 h'));
  assert.ok(!html.includes('16 h') && !/24\s*\/\s*7/.test(html));
});

test('année d’établissement 2019', () => {
  assert.ok(html.includes('Depuis 2019') && html.includes('"foundingDate":"2019"'));
});

test('aucune trace de WordPress / MongoDB dans le dépôt', () => {
  const bad = /wp-content|wp-includes|woocommerce|mongodb|mongoose/i;
  const walk = (d) =>
    readdirSync(d).flatMap((f) => {
      if (['.git', 'node_modules', 'dist', 'docs', 'test'].includes(f)) return [];
      const p = join(d, f);
      return statSync(p).isDirectory() ? walk(p) : [p];
    });
  for (const f of walk(root)) {
    if (/\.(md|png|jpg|webp)$/.test(f)) continue;
    assert.ok(!bad.test(readFileSync(f, 'utf8')), `${f} mentionne une techno interdite`);
  }
});
