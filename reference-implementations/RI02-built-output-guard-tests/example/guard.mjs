// RI02: guard checks over BUILT output (the files that will be served).
// Key rule: a missing build directory is a FAILURE, never a skip.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

export class BuildOutputMissingError extends Error {
  constructor(dir) {
    super(`Build output not found or empty: ${dir}. Run the build first. This is a failure, not a skip.`);
    this.name = 'BuildOutputMissingError';
  }
}

export function assertBuildExists(dir) {
  if (!dir || !existsSync(dir) || !statSync(dir).isDirectory()) throw new BuildOutputMissingError(dir);
  if (listHtml(dir).length === 0) throw new BuildOutputMissingError(dir);
  return dir;
}

export function listHtml(dir) {
  const out = [];
  const walk = (d) => {
    for (const name of readdirSync(d)) {
      const p = join(d, name);
      if (statSync(p).isDirectory()) walk(p);
      else if (name.endsWith('.html')) out.push(p);
    }
  };
  walk(dir);
  return out.sort();
}

const first = (re, s) => (s.match(re) ?? [])[1];

export function parsePage(html) {
  const title = first(/<title[^>]*>([\s\S]*?)<\/title>/i, html)?.trim();
  const description = first(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i, html);
  const canonical = first(/<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i, html);
  const robots = first(/<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i, html) ?? '';
  const h1Count = (html.match(/<h1[\s>]/gi) ?? []).length;
  const jsonLd = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const text = html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ');
  return { title, description, canonical, robots, h1Count, jsonLd, text };
}

const defaults = {
  titleMin: 15, titleMax: 60, descMin: 50, descMax: 160,
  bannedWords: [], allowRatings: false, mode: 'production',
};

export function checkBuiltOutput(dir, options = {}) {
  assertBuildExists(dir); // throws: no silent pass
  const o = { ...defaults, ...options };
  const problems = [];
  const titles = new Map();
  const descriptions = new Map();
  for (const file of listHtml(dir)) {
    const rel = file.slice(dir.length + 1);
    const page = parsePage(readFileSync(file, 'utf8'));
    const noindex = /noindex/i.test(page.robots);
    if (o.mode === 'preview') {
      if (!noindex) problems.push(`${rel}: preview page is indexable (missing noindex)`);
      continue;
    }
    if (noindex) continue; // intentionally unindexed pages skip content checks
    if (!page.title) problems.push(`${rel}: missing title`);
    else {
      if (page.title.length < o.titleMin || page.title.length > o.titleMax) problems.push(`${rel}: title length ${page.title.length} outside ${o.titleMin}-${o.titleMax}`);
      if (titles.has(page.title)) problems.push(`${rel}: title duplicates ${titles.get(page.title)}`);
      titles.set(page.title, rel);
    }
    if (!page.description) problems.push(`${rel}: missing meta description`);
    else {
      if (page.description.length < o.descMin || page.description.length > o.descMax) problems.push(`${rel}: description length ${page.description.length} outside ${o.descMin}-${o.descMax}`);
      if (descriptions.has(page.description)) problems.push(`${rel}: description duplicates ${descriptions.get(page.description)}`);
      descriptions.set(page.description, rel);
    }
    if (!page.canonical || !/^https:\/\//.test(page.canonical)) problems.push(`${rel}: canonical missing or not absolute https`);
    if (page.h1Count !== 1) problems.push(`${rel}: expected exactly 1 h1, found ${page.h1Count}`);
    for (const block of page.jsonLd) {
      let parsed;
      try { parsed = JSON.parse(block); } catch { problems.push(`${rel}: JSON-LD does not parse`); continue; }
      for (const node of [].concat(parsed)) {
        if (!node['@context'] || !node['@type']) problems.push(`${rel}: JSON-LD node missing @context or @type`);
        if (!o.allowRatings && JSON.stringify(node).match(/aggregateRating|"@type":"Review"/)) problems.push(`${rel}: rating/review markup without verified source`);
      }
    }
    for (const w of o.bannedWords) {
      if (new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(page.text)) problems.push(`${rel}: banned word "${w}"`);
    }
  }
  if (o.mode === 'preview') {
    const robotsPath = join(dir, 'robots.txt');
    if (!existsSync(robotsPath) || !/Disallow:\s*\/\s*$/m.test(readFileSync(robotsPath, 'utf8'))) problems.push('robots.txt must disallow everything in preview');
    if (existsSync(join(dir, 'sitemap.xml'))) problems.push('preview build must not ship sitemap.xml');
  } else if (!existsSync(join(dir, 'sitemap.xml'))) {
    problems.push('sitemap.xml missing');
  }
  return problems;
}
