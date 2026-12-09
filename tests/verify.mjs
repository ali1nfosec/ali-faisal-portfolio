import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const requiredPages = ['index.html', 'learning.html', 'cv.html', 'glossary.html', 'roadmap.html'];
const forbiddenNames = ['a' + 'thar', 'digital-' + 'trust-lab', 'trust.js'];
const forbiddenText = ['Try ' + 'Athar', 'Try Digital ' + 'Trust Lab', 'Athar Volunteer Operations ' + 'System', 'Digital ' + 'Trust Lab'];

for (const page of requiredPages) {
  const path = join(root, page);
  if (!statSync(path).isFile()) throw new Error(`Missing page: ${page}`);
  const html = readFileSync(path, 'utf8');
  if (!html.includes('<title>')) throw new Error(`Missing title: ${page}`);
  if (!html.includes('site.js')) throw new Error(`Missing shared script: ${page}`);
}

const htmlFiles = readdirSync(root).filter((name) => extname(name) === '.html');
const publicText = htmlFiles.map((name) => readFileSync(join(root, name), 'utf8')).join('\n');
for (const value of forbiddenText) {
  if (publicText.includes(value)) throw new Error(`Forbidden public project text: ${value}`);
}
for (const value of forbiddenNames) {
  if (htmlFiles.some((name) => name.toLowerCase().includes(value))) throw new Error(`Forbidden public page name: ${value}`);
}

const routes = JSON.parse(readFileSync(join(root, 'manus-routes.json'), 'utf8'));
for (const route of routes.routes) {
  const path = route.path === '/' ? 'index.html' : route.path.slice(1);
  if (!statSync(join(root, path)).isFile()) throw new Error(`Route target missing: ${route.path}`);
}

const localRefs = [...publicText.matchAll(/(?:href|src)="([^"#?]+)(?:\?[^"#]*)?"/g)].map((match) => match[1]);
for (const ref of localRefs) {
  if (/^(https?:|mailto:|javascript:)/.test(ref)) continue;
  if (!statSync(join(root, ref)).isFile()) throw new Error(`Missing local reference: ${ref}`);
}

console.log('Learning portfolio pages, routes, local links, and public-scope checks passed.');
