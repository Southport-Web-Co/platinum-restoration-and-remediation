#!/usr/bin/env node
/*
 * Tiny static site build. No dependencies.
 *
 *   node build.js        → writes the finished site to dist/
 *
 * Each file in src/pages/ starts with a JSON block describing the page:
 *
 *   <script type="application/json" id="page">{ "title": "...", ... }</script>
 *
 * The rest of the file is the page body. It is wrapped in src/layout.html.
 * `<!-- @include name -->` pulls in src/partials/name.html.
 * `<!-- @faq -->` renders the page's "faqs" as a visible FAQ section
 * (the same questions also go into FAQPage structured data).
 */
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, 'src');
const OUT = path.join(__dirname, 'dist');

const SITE = {
  url: 'https://platinumrestorationwi.com',
  name: 'Platinum Restoration & Remediation',
  phone: '(262) 945-7568',
  tel: '+12629457568',
};

const BUSINESS_ID = `${SITE.url}/#business`;

const BUSINESS = {
  '@type': 'HomeAndConstructionBusiness',
  '@id': BUSINESS_ID,
  name: SITE.name,
  url: `${SITE.url}/`,
  telephone: '+1-262-945-7568',
  image: `${SITE.url}/img/hero.webp`,
  description:
    'IICRC-certified, licensed and insured restoration company providing 24/7 water damage, fire and smoke, mold and storm damage restoration in Southeast Wisconsin and Northeast Illinois.',
  priceRange: '$$',
  areaServed: [
    'Kenosha County, WI',
    'Racine County, WI',
    'Milwaukee County, WI',
    'Waukesha County, WI',
    'Walworth County, WI',
    'Lake County, IL',
    'McHenry County, IL',
  ].map((name) => ({ '@type': 'AdministrativeArea', name })),
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  knowsAbout: [
    'Water damage restoration',
    'Fire and smoke damage restoration',
    'Mold remediation',
    'Storm damage restoration',
  ],
  // Add Google Business Profile, Facebook, Yelp, BBB URLs here once they exist.
  sameAs: [],
};

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function readPages() {
  return fs
    .readdirSync(path.join(SRC, 'pages'))
    .filter((f) => f.endsWith('.html'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(SRC, 'pages', file), 'utf8');
      const m = raw.match(/<script type="application\/json" id="page">([\s\S]*?)<\/script>/);
      if (!m) throw new Error(`${file}: missing page JSON block`);
      let meta;
      try {
        meta = JSON.parse(m[1]);
      } catch (e) {
        throw new Error(`${file}: bad page JSON: ${e.message}`);
      }
      return { file, meta, body: raw.replace(m[0], '').trim() };
    });
}

function include(html, depth = 0) {
  if (depth > 5) throw new Error('include nesting too deep');
  return html.replace(/<!-- @include ([\w-]+) -->/g, (_, name) =>
    include(fs.readFileSync(path.join(SRC, 'partials', `${name}.html`), 'utf8'), depth + 1)
  );
}

function renderFaq(faqs) {
  if (!faqs || !faqs.length) return '';
  const items = faqs
    .map(
      (f) => `      <details class="faq__item">
        <summary><h3>${esc(f.q)}</h3></summary>
        <p>${esc(f.a)}</p>
      </details>`
    )
    .join('\n');
  return `<section class="section faq" id="faq" aria-labelledby="faq-title">
  <div class="container container--narrow">
    <div class="section__head">
      <p class="eyebrow eyebrow--dark">FAQ</p>
      <h2 id="faq-title">Frequently Asked Questions</h2>
    </div>
    <div class="faq__list">
${items}
    </div>
  </div>
</section>`;
}

function schemaFor(meta) {
  const url = `${SITE.url}${meta.path}`;
  const graph = [BUSINESS];

  if (meta.path === '/') {
    graph.push({ '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: `${SITE.url}/`, name: SITE.name, publisher: { '@id': BUSINESS_ID } });
  }

  if (meta.service) {
    graph.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: meta.service.name,
      serviceType: meta.service.serviceType || meta.service.name,
      description: meta.description,
      url,
      provider: { '@id': BUSINESS_ID },
      areaServed: BUSINESS.areaServed,
      availableChannel: { '@type': 'ServiceChannel', servicePhone: { '@type': 'ContactPoint', telephone: BUSINESS.telephone, contactType: 'emergency service', hoursAvailable: '24/7' } },
    });
  }

  if (meta.path !== '/' && meta.breadcrumb) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: meta.breadcrumb, item: url },
      ],
    });
  }

  if (meta.faqs && meta.faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: meta.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
}

function breadcrumbHtml(meta) {
  if (meta.path === '/' || !meta.breadcrumb || meta.noindex) return '';
  return `<nav class="breadcrumb" aria-label="Breadcrumb"><div class="container"><ol><li><a href="/">Home</a></li><li aria-current="page">${esc(meta.breadcrumb)}</li></ol></div></nav>`;
}

function markActive(html, p) {
  return html.replace(/<a ([^>]*?)href="([^"]+)"([^>]*)data-nav([^>]*)>/g, (all, a, href, b, c) =>
    href === p ? `<a ${a}href="${href}"${b}data-nav aria-current="page"${c}>` : all
  );
}

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const s = path.join(from, entry.name);
    const d = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function build() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });

  const layout = include(fs.readFileSync(path.join(SRC, 'layout.html'), 'utf8'));
  const pages = readPages();
  const today = new Date().toISOString().slice(0, 10);

  for (const { file, meta, body } of pages) {
    for (const key of ['title', 'description', 'path']) {
      if (!meta[key]) throw new Error(`${file}: missing "${key}"`);
    }
    if (meta.title.length > 65) console.warn(`  ! ${file}: title is ${meta.title.length} chars (aim for ≤ 60)`);
    if (meta.description.length > 160) console.warn(`  ! ${file}: description is ${meta.description.length} chars (aim for ≤ 155)`);

    const url = `${SITE.url}${meta.path}`;
    const content = include(body).replace('<!-- @faq -->', renderFaq(meta.faqs));
    const preload = meta.preload ? `<link rel="preload" as="image" href="${meta.preload}" fetchpriority="high">` : '';

    let html = layout
      .replace(/{{title}}/g, esc(meta.title))
      .replace(/{{description}}/g, esc(meta.description))
      .replace(/{{url}}/g, url)
      .replace(/{{ogImage}}/g, `${SITE.url}${meta.ogImage || '/img/og-image.jpg'}`)
      .replace('{{robots}}', meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large')
      .replace('{{canonical}}', meta.noindex ? '' : `<link rel="canonical" href="${url}">`)
      .replace('{{preload}}', preload)
      .replace('{{schema}}', meta.noindex ? '' : `<script type="application/ld+json">\n${schemaFor(meta)}\n</script>`)
      .replace('{{breadcrumb}}', breadcrumbHtml(meta))
      .replace('{{content}}', content);
    html = markActive(html, meta.path);

    const outFile = meta.outFile
      ? path.join(OUT, meta.outFile)
      : path.join(OUT, meta.path, 'index.html');
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, html);
    console.log(`  ${meta.outFile ? '/' + meta.outFile : meta.path}`);
  }

  for (const dir of ['css', 'js', 'img']) copyDir(path.join(SRC, dir), path.join(OUT, dir));
  for (const f of ['robots.txt', '_redirects', 'favicon.svg']) {
    if (fs.existsSync(path.join(SRC, f))) fs.copyFileSync(path.join(SRC, f), path.join(OUT, f));
  }

  const urls = pages
    .filter((p) => !p.meta.noindex)
    .sort((a, b) => a.meta.path.localeCompare(b.meta.path))
    .map((p) => `  <url>\n    <loc>${SITE.url}${p.meta.path}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
    .join('\n');
  fs.writeFileSync(
    path.join(OUT, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  );

  console.log(`Built ${pages.length} pages → dist/`);
}

build();
