// Génère dist/ à partir de data/brand.json — site statique, aucune dépendance, aucun WordPress.
import { readFileSync, writeFileSync, mkdirSync, cpSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(join(root, 'data/brand.json'), 'utf8'));
const { brand } = data;
const locations = data.locations.filter((l) => l.publish);

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const fmt = (t) => t.replace(':00', ' h').replace(':', ' h ');
const hoursLine = (l) => (l.hours ? `${fmt(l.hours.open)} – ${fmt(l.hours.close)}, ${l.hours.days}` : 'Heures : appelez-nous');

const jsonLd = locations.map((l) => ({
  '@context': 'https://schema.org',
  '@type': 'CafeOrCoffeeShop',
  name: brand.name,
  url: `https://${brand.domain}/`,
  telephone: brand.phone,
  foundingDate: String(brand.foundingYear),
  servesCuisine: ['Latin American', 'Empanadas', 'Nachos'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: l.street,
    addressLocality: l.city,
    addressRegion: l.province,
    postalCode: l.postalCode,
    addressCountry: 'CA',
  },
  ...(l.hours
    ? {
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: l.hours.open,
            closes: l.hours.close,
          },
        ],
      }
    : {}),
}));

const cards = locations
  .map(
    (l) => `      <article class="loc" id="${esc(l.id)}">
        <h3>${esc(l.neighbourhood)}</h3>
        <address>${esc(l.street)}<br>${esc(l.city)} (${esc(l.province)}) ${esc(l.postalCode)}</address>
        <p class="hours">${esc(hoursLine(l))}</p>
        <p><a href="tel:${esc(brand.phone.replace(/[^+\d]/g, ''))}">${esc(brand.phoneDisplay)}</a></p>
      </article>`
  )
  .join('\n');

const html = `<!doctype html>
<html lang="fr-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(brand.name)} — Montréal</title>
<meta name="description" content="${esc(brand.description)}">
<link rel="canonical" href="https://${esc(brand.domain)}/">
<link rel="stylesheet" href="styles.css">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
<header>
  <h1>${esc(brand.name)}</h1>
  <p>${esc(brand.description)}</p>
  <p><a class="cta" href="tel:${esc(brand.phone.replace(/[^+\d]/g, ''))}">Appeler : ${esc(brand.phoneDisplay)}</a></p>
</header>
<main>
  <section aria-labelledby="empl">
    <h2 id="empl">Nos emplacements</h2>
    <div class="grid">
${cards}
    </div>
  </section>
</main>
<footer>
  <p>${esc(brand.publicGroupName)} · Depuis ${brand.foundingYear}</p>
</footer>
</body>
</html>
`;

const out = join(root, 'dist');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'index.html'), html);
cpSync(join(root, 'site/styles.css'), join(out, 'styles.css'));
console.log(`dist/ généré — ${locations.length} emplacement(s) publié(s).`);
