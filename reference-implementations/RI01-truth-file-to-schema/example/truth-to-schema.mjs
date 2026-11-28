// RI01: generate Organization/LocalBusiness + Product/Offer JSON-LD, an AI-answer text file
// and a sitemap from ONE truth object. Zero dependencies.

const AVAILABILITY = {
  in_stock: 'https://schema.org/InStock',
  out_of_stock: 'https://schema.org/OutOfStock',
  preorder: 'https://schema.org/PreOrder',
  discontinued: 'https://schema.org/Discontinued',
};

const isHttps = (u) => typeof u === 'string' && /^https:\/\/[^\s/]+/.test(u);

export function validateTruth(truth) {
  const errors = [];
  if (!truth || typeof truth !== 'object') return ['truth must be an object'];
  if (!['store', 'local-service'].includes(truth.kind)) errors.push('kind must be store or local-service');
  const o = truth.org ?? {};
  if (!o.name) errors.push('org.name required');
  if (!isHttps(o.url)) errors.push('org.url must be an https URL');
  if (!o.description) errors.push('org.description required');
  if (truth.kind === 'local-service') {
    if (!o.phone) errors.push('local-service needs org.phone');
    if (!o.address || !o.address.locality) errors.push('local-service needs org.address.locality');
    if (!Array.isArray(o.areaServed) || o.areaServed.length === 0) errors.push('local-service needs org.areaServed');
  }
  const skus = new Set();
  for (const p of truth.products ?? []) {
    if (!p.sku) errors.push('product needs sku');
    if (skus.has(p.sku)) errors.push(`duplicate sku ${p.sku}`);
    skus.add(p.sku);
    if (!p.name) errors.push(`product ${p.sku} needs name`);
    if (!/^\d+\.\d{2}$/.test(String(p.price ?? ''))) errors.push(`product ${p.sku} price must look like 24.00`);
    if (!/^[A-Z]{3}$/.test(p.currency ?? '')) errors.push(`product ${p.sku} currency must be ISO 4217`);
    if (!(p.availability in AVAILABILITY)) errors.push(`product ${p.sku} availability invalid`);
    if (!isHttps(p.url)) errors.push(`product ${p.sku} url must be https`);
  }
  for (const s of truth.services ?? []) {
    if (!s.name || !s.description) errors.push('service needs name and description');
  }
  // Ratings are only allowed from a verified, named review source.
  if (truth.reviews) {
    const r = truth.reviews;
    if (!r.source || r.verified !== true) errors.push('reviews need a named source and verified:true');
    if (!(r.count > 0) || !(r.average >= 1 && r.average <= 5)) errors.push('reviews need count>0 and average 1-5');
  }
  return errors;
}

function assertValid(truth) {
  const e = validateTruth(truth);
  if (e.length) throw new Error('Invalid truth file: ' + e.join('; '));
}

export function organizationSchema(truth) {
  assertValid(truth);
  const o = truth.org;
  const node = {
    '@context': 'https://schema.org',
    '@type': truth.kind === 'local-service' ? 'LocalBusiness' : 'Organization',
    '@id': `${o.url}#organization`,
    name: o.name,
    url: o.url,
    description: o.description,
  };
  if (o.logo) node.logo = o.logo;
  if (o.sameAs?.length) node.sameAs = o.sameAs;
  if (o.phone) node.telephone = o.phone;
  if (o.address) node.address = { '@type': 'PostalAddress', addressLocality: o.address.locality, ...(o.address.region ? { addressRegion: o.address.region } : {}) };
  if (o.areaServed?.length) node.areaServed = o.areaServed.map((n) => ({ '@type': 'Place', name: n }));
  if (o.hours) node.openingHours = o.hours;
  if (truth.reviews) {
    node.aggregateRating = { '@type': 'AggregateRating', ratingValue: truth.reviews.average, reviewCount: truth.reviews.count };
  }
  return node;
}

export function productSchemas(truth) {
  assertValid(truth);
  return (truth.products ?? []).map((p) => ({
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${p.url}#product`,
    sku: p.sku,
    name: p.name,
    ...(p.description ? { description: p.description } : {}),
    ...(p.image ? { image: p.image } : {}),
    brand: { '@type': 'Brand', name: truth.org.name },
    offers: {
      '@type': 'Offer',
      url: p.url,
      price: p.price,
      priceCurrency: p.currency,
      availability: AVAILABILITY[p.availability],
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@id': `${truth.org.url}#organization` },
    },
  }));
}

export function serviceSchemas(truth) {
  assertValid(truth);
  return (truth.services ?? []).map((s) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    description: s.description,
    provider: { '@id': `${truth.org.url}#organization` },
    ...(truth.org.areaServed ? { areaServed: truth.org.areaServed.map((n) => ({ '@type': 'Place', name: n })) } : {}),
  }));
}

export function jsonLdScript(node) {
  // Escape "<" so a value can never close the script tag.
  return `<script type="application/ld+json">${JSON.stringify(node).replace(/</g, '\\u003c')}</script>`;
}

export function llmsTxt(truth) {
  assertValid(truth);
  const o = truth.org;
  const lines = [`# ${o.name}`, '', `> ${o.description}`, ''];
  if (truth.kind === 'local-service') {
    lines.push('## Contact and coverage', `- Phone: ${o.phone}`, `- Based in: ${o.address.locality}`, `- Areas served: ${o.areaServed.join(', ')}`);
    if (o.hours) lines.push(`- Hours: ${[].concat(o.hours).join('; ')}`);
    lines.push('');
  }
  if (truth.products?.length) {
    lines.push('## Products');
    for (const p of truth.products) {
      lines.push(`- [${p.name}](${p.url}): ${p.price} ${p.currency}, ${p.availability.replace('_', ' ')}${p.description ? '. ' + p.description : ''}`);
    }
    lines.push('');
  }
  if (truth.services?.length) {
    lines.push('## Services');
    for (const s of truth.services) lines.push(`- ${s.name}: ${s.description}`);
    lines.push('');
  }
  if (truth.faqs?.length) {
    lines.push('## Answers');
    for (const f of truth.faqs) lines.push(`- ${f.q} ${f.a}`);
    lines.push('');
  }
  lines.push(`Canonical site: ${o.url}`, '');
  return lines.join('\n');
}

const xml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function sitemapXml(truth) {
  assertValid(truth);
  const base = truth.org.url.replace(/\/$/, '');
  const urls = [];
  for (const pg of truth.pages ?? [{ path: '/' }]) {
    if (pg.indexable === false) continue;
    urls.push(base + pg.path);
  }
  for (const p of truth.products ?? []) {
    if (p.availability !== 'discontinued') urls.push(p.url);
  }
  const unique = [...new Set(urls)].sort();
  const body = unique.map((u) => `  <url><loc>${xml(u)}</loc></url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

export function buildAll(truth) {
  return {
    'schema/organization.json': organizationSchema(truth),
    'schema/products.json': productSchemas(truth),
    'schema/services.json': serviceSchemas(truth),
    'llms.txt': llmsTxt(truth),
    'sitemap.xml': sitemapXml(truth),
  };
}
