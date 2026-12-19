// Runs after `vite build`. Writes ready-made HTML for the public pages, so search engines and
// AI tools that do not run JavaScript can read them, plus structured data, sitemap.xml and llms.txt.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(here, '../dist');
const ssr = path.join(here, '../dist-ssr');
const { render } = await import(pathToFileURL(path.join(ssr, 'entry-server.js')));
const c = await import(pathToFileURL(path.join(here, '../src/content.js')));
const SITE = c.SITE_URL;

// Use the settings saved in the admin panel, so the built page matches what visitors see.
async function siteSettings() {
  try {
    const res = await fetch(`${SITE}/api/site`, { signal: AbortSignal.timeout(8000) });
    if (res.ok) return { ...c.defaultSite, ...(await res.json()) };
  } catch { /* Offline build: fall back to the defaults below. */ }
  console.warn('prerender: using default site settings');
  return c.defaultSite;
}
const site = await siteSettings();
const abs = (src) => (src.startsWith('http') ? src : SITE + src);

// ---------- Structured data (schema.org). Only facts shown on the page. ----------
const ORG = `${SITE}/#organization`;
const ACADEMY = `${SITE}/#academy`;
const vadodara = { '@type': 'City', name: 'Vadodara', containedInPlace: { '@type': 'State', name: 'Gujarat', containedInPlace: { '@type': 'Country', name: 'India' } } };
const locations = c.grounds.map((g) => ({
  '@type': 'SportsActivityLocation',
  '@id': `${SITE}/#ground-${g.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`,
  name: g.name,
  description: g.tag,
  address: {
    '@type': 'PostalAddress',
    ...(g.address && { streetAddress: g.address }),
    addressLocality: `${g.area}, Vadodara`,
    addressRegion: 'Gujarat',
    addressCountry: 'IN',
  },
  hasMap: g.map,
  ...(g.img && { image: abs(c.photo(g.img)) }),
}));
const service = (name, description) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, description, provider: { '@id': ORG }, areaServed: vadodara } });

const graph = [
  {
    '@type': 'WebSite',
    '@id': `${SITE}/#website`,
    url: `${SITE}/`,
    name: c.BRAND,
    alternateName: ['Hindustan United', 'HU Sports'],
    inLanguage: 'en-IN',
    publisher: { '@id': ORG },
  },
  {
    '@type': 'SportsOrganization',
    '@id': ORG,
    name: c.BRAND,
    alternateName: c.ALTERNATE_NAMES,
    description: c.aboutQuestions[0][1],
    url: `${SITE}/`,
    logo: { '@type': 'ImageObject', url: `${SITE}/assets/logo-square.png` },
    image: `${SITE}/assets/og-image.jpg`,
    telephone: site.contact.phone.replace(/\s/g, ''),
    email: c.EMAIL,
    address: { '@type': 'PostalAddress', addressLocality: 'Vadodara', addressRegion: 'Gujarat', addressCountry: 'IN' },
    areaServed: vadodara,
    sport: ['Football', 'Cricket', 'Pickleball', 'Volleyball', 'Badminton'],
    sameAs: [site.contact.instagram],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: site.contact.phone.replace(/\s/g, ''),
      email: c.EMAIL,
      areaServed: 'IN',
    },
    subOrganization: [{ '@id': ACADEMY }, { '@id': `${SITE}/#mini-kickers` }],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Sports events and management',
      itemListElement: c.management.points.map(([name, description]) => service(name, description)),
    },
  },
  {
    '@type': 'SportsOrganization',
    '@id': ACADEMY,
    name: 'Hindustan United Sports Football Academy',
    alternateName: ['Hindustan United Academy', 'Hindustan United Football Academy'],
    description: 'Football coaching in Vadodara for ages 5 and over, led by AIFF C and D licence holders at six grounds.',
    url: `${SITE}/#academy`,
    sport: 'Football',
    parentOrganization: { '@id': ORG },
    location: locations.map((l) => ({ '@id': l['@id'] })),
    employee: site.coaches.map((p) => ({ '@type': 'Person', name: p.name, jobTitle: p.role, image: abs(p.image) })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Football programmes',
      itemListElement: c.programs.map((p) => service(`${p.name} (${p.tab})`, p.line)),
    },
  },
  {
    '@type': 'SportsOrganization',
    '@id': `${SITE}/#mini-kickers`,
    name: 'Mini Kickers',
    description: 'Grassroots football and movement programme for young children in Vadodara, run by Hindustan United Sports.',
    url: `${SITE}/#mini-kickers`,
    sport: 'Football',
    parentOrganization: { '@id': ORG },
    sameAs: [c.MINI_KICKERS_INSTAGRAM],
  },
  ...locations,
  {
    '@type': 'WebPage',
    '@id': `${SITE}/#webpage`,
    url: `${SITE}/`,
    name: 'Hindustan United Sports, Vadodara',
    isPartOf: { '@id': `${SITE}/#website` },
    about: { '@id': ORG },
    primaryImageOfPage: abs(site.hero.image),
    inLanguage: 'en-IN',
  },
  {
    '@type': 'FAQPage',
    '@id': `${SITE}/#faq`,
    mainEntity: c.aboutQuestions.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  },
];

const drillsGraph = [
  {
    '@type': 'CollectionPage',
    '@id': `${SITE}/drills#webpage`,
    url: `${SITE}/drills`,
    name: 'Football drills library',
    isPartOf: { '@id': `${SITE}/#website` },
    publisher: { '@id': ORG },
    inLanguage: 'en-IN',
  },
  {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Football drills', item: `${SITE}/drills` },
    ],
  },
];

const ld = (items) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': items }).replace(/</g, '\\u003c')}</script>`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// ---------- Pages ----------
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
function page({ url, title, description, robots, body = '', data = [] }) {
  let html = template
    .replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(description)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(description)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${SITE}${url}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${SITE}${url}`)
    .replace('<!--structured-data-->', data.length ? ld(data) : '')
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  if (robots) {
    html = html.replace(/<meta name="robots" content="[^"]*"/, `<meta name="robots" content="${robots}"`)
      .replace(/\s*<link rel="canonical"[^>]*>/, '');
  }
  return html;
}

const write = (file, text) => fs.writeFileSync(path.join(dist, file), text);
write('index.html', page({
  url: '/',
  title: template.match(/<title>(.*?)<\/title>/)[1].replace(/&amp;/g, '&'),
  description: template.match(/<meta name="description" content="([^"]*)"/)[1],
  body: render('/', site),
  data: graph,
}));
write('drills.html', page({
  url: '/drills',
  title: 'Football Drills Library: 254 Drills with Steps | Hindustan United Sports',
  description: '254 free football drills from Hindustan United Sports, Vadodara: dribbling, shooting, passing, speed, agility, goalkeeping and more, each with step-by-step instructions.',
  body: render('/drills', site),
  data: drillsGraph,
}));
write('admin.html', page({ url: '/admin', title: 'Admin | Hindustan United Sports', description: 'Admin panel.', robots: 'noindex, nofollow' }));

// ---------- sitemap.xml ----------
const today = new Date().toISOString().slice(0, 10);
const urls = ['/', '/drills', '/30-day-plan.html', '/u12-sessions/index.html'];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`);

// ---------- llms.txt: a plain summary for AI tools (an emerging convention, not a standard) ----------
const list = (items) => items.map(([a, b]) => `- ${a}: ${b}`).join('\n');
write('llms.txt', `# ${c.BRAND}

> ${c.aboutQuestions[0][1]}

Also known as: ${c.ALTERNATE_NAMES.join(', ')}.
Website: ${SITE}/
Phone and WhatsApp: ${site.contact.phone}
Email: ${c.EMAIL}
Instagram: ${site.contact.instagram} (Mini Kickers: ${c.MINI_KICKERS_INSTAGRAM})

## Sports community
${c.community.body.map(([a, b]) => `${a} ${b}`).join('\n')}

## Sports events and management
${list(c.management.points)}

## Football academy
Coaching led by AIFF C and D licence holders. The first session is free.
${list(c.programs.map((p) => [`${p.name} (${p.tab})`, p.line]))}
- Mini Kickers (ages 4–9): grassroots football and movement for young children.

## Grounds in Vadodara
${c.grounds.map((g) => `- ${g.name}, ${g.area}${g.address ? ` (${g.address})` : ''}`).join('\n')}

## Recent events
${c.events.map((e) => `- ${e.name} (${e.when}): ${e.text}`).join('\n')}

## Questions and answers
${c.aboutQuestions.map(([q, a]) => `### ${q}\n${a}`).join('\n\n')}

## Pages
- [Home](${SITE}/)
- [Football drills library](${SITE}/drills)
- [30-day training program](${SITE}/30-day-plan.html)
- [Under 12 session plans](${SITE}/u12-sessions/index.html)
`);

fs.rmSync(ssr, { recursive: true, force: true });
console.log(`prerender: wrote index.html, drills.html, admin.html, sitemap.xml, llms.txt (${(fs.statSync(path.join(dist, 'index.html')).size / 1024).toFixed(0)} KB home page)`);
