import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFile(join(root, file), 'utf8');
const assert = (condition, message) => { if (!condition) throw new Error(message); };

const trust = await read('trust.js');
const trustPage = await read('digital-trust-lab.html');
const athar = await read('athar.js');
const atharPage = await read('athar.html');
const portfolio = await read('index.html');

assert((trust.match(/answer:'(suspicious|safe|uncertain)'/g) || []).length === 14, 'Trust Lab must contain 14 scenarios');
assert(trust.includes("answer:'safe'") && trust.includes("answer:'uncertain'"), 'Trust Lab must include safe and uncertain classifications');
assert(/warnings:\[\[.*false/.test(trust), 'Trust Lab must include incorrect warning options');
assert(!trust.includes('.innerHTML'), 'Trust Lab must not use innerHTML');
assert(trust.includes('textContent') && trust.includes('createElement'), 'Trust Lab must use safe DOM APIs');
assert(trustPage.includes('aria-live') && trust.includes('Insufficient information'), 'Trust Lab accessibility and uncertainty copy must be present');
assert(athar.includes('safeCsvCell') && /\\s.*=\+\\-@/.test(athar), 'Athar must guard CSV formula-like prefixes');
assert(athar.includes('volunteerSelect') && athar.includes('VOLUNTEER_ID_KEY'), 'Athar must support explicit demo volunteer identity');
assert(athar.includes('data-edit-volunteer'), 'Athar must support editing fictional volunteers');
assert(atharPage.includes('Volunteer identity (demo)'), 'Athar identity selector must be visible in the UI');
assert(portfolio.includes('github.com/ali1nfosec/athar-volunteer-operations') && portfolio.includes('github.com/ali1nfosec/digital-trust-lab'), 'Portfolio must link to both public project repositories');
for (const file of ['index.html', 'learning.html', 'athar.html', 'digital-trust-lab.html', 'styles.css', 'site.js', 'athar.js', 'trust.js', 'assets/mark.svg', 'docs/learning-references.md', 'PROJECT-EXPLANATION-GUIDE-AR.md']) {
  assert(existsSync(join(root, file)), `Missing required file: ${file}`);
}

const localFiles = ['index.html', 'learning.html', 'athar.html', 'digital-trust-lab.html'];
for (const file of localFiles) {
  const source = await read(file);
  const refs = [...source.matchAll(/(?:href|src)=["']([^"']+)["']/g)].map((match) => match[1]);
  for (const ref of refs) {
    if (/^(#|https?:|mailto:|data:|javascript:)/.test(ref)) continue;
    const target = ref.split('#')[0].split('?')[0];
    assert(existsSync(join(root, dirname(file), target)), `${file} references missing ${target}`);
  }
}
console.log('Portfolio, Trust Lab, Athar, security-boundary, and local-link checks passed.');
