import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const requiredPages = ['index.html', 'learning.html', 'academy.html', 'cv.html', 'glossary.html', 'roadmap.html', 'path-lab.html', 'dissect.html', 'logic-trap.html'];
const forbiddenNames = ['a' + 'thar', 'digital-' + 'trust-lab', 'trust.js'];
const forbiddenText = ['Try ' + 'Athar', 'Try Digital ' + 'Trust Lab', 'Athar Volunteer Operations ' + 'System', 'Digital ' + 'Trust Lab'];

for (const page of requiredPages) {
  const path = join(root, page);
  if (!statSync(path).isFile()) throw new Error(`Missing page: ${page}`);
  const html = readFileSync(path, 'utf8');
  if (!html.includes('<title')) throw new Error(`Missing title: ${page}`);
  if (!html.includes('site.js')) throw new Error(`Missing shared script: ${page}`);
  if (!html.includes('data-page="academy.html"')) throw new Error(`Atlas navigation link missing: ${page}`);
  if (html.includes('>data-en="') || html.includes('>data-ar="')) throw new Error(`Leaked translation attributes in page text: ${page}`);
  for (const tag of html.match(/<[A-Za-z][^>]*>/g) || []) {
    if ((tag.match(/\sdata-en=/g) || []).length > 1) throw new Error(`Duplicate English translation attribute: ${page}`);
    if ((tag.match(/\sdata-ar=/g) || []).length > 1) throw new Error(`Duplicate Arabic translation attribute: ${page}`);
  }
}

const siteOrigin = 'https://ali-faisal-portfolio.vercel.app';
const canonicalPages = {
  'index.html': `${siteOrigin}/`,
  'learning.html': `${siteOrigin}/learning.html`,
  'academy.html': `${siteOrigin}/academy.html`,
  'glossary.html': `${siteOrigin}/glossary.html`,
  'cv.html': `${siteOrigin}/cv.html`,
  'roadmap.html': `${siteOrigin}/roadmap.html`,
  'path-lab.html': `${siteOrigin}/path-lab.html`,
  'dissect.html': `${siteOrigin}/dissect.html`,
  'logic-trap.html': `${siteOrigin}/logic-trap.html`
};
function readAttribute(tag, name) {
  return tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1] || '';
}
function readMeta(html, attribute, value, page) {
  const tags = [...html.matchAll(/<meta\b[^>]*>/g)].map((match) => match[0])
    .filter((tag) => tag.includes(`${attribute}="${value}"`));
  if (tags.length !== 1) throw new Error(`${page} should have one ${attribute}=${value} meta tag.`);
  return readAttribute(tags[0], 'content');
}
function collectSchemaUrls(value, urls = []) {
  if (Array.isArray(value)) value.forEach((item) => collectSchemaUrls(item, urls));
  else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      if ((key === '@id' || key === 'url') && typeof child === 'string') urls.push(child);
      collectSchemaUrls(child, urls);
    }
  }
  return urls;
}
const seenTitles = new Set();
const seenDescriptions = new Set();
for (const [page, canonical] of Object.entries(canonicalPages)) {
  const html = readFileSync(join(root, page), 'utf8');
  const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/);
  if (!titleMatch) throw new Error(`SEO title missing on ${page}.`);
  const title = titleMatch[1].trim();
  const description = readMeta(html, 'name', 'description', page);
  if (title.length < 25 || title.length > 70 || seenTitles.has(title)) throw new Error(`SEO title is too short, long, or duplicated on ${page}.`);
  if (description.length < 50 || description.length > 160 || seenDescriptions.has(description)) throw new Error(`SEO description is out of range or duplicated on ${page}.`);
  seenTitles.add(title); seenDescriptions.add(description);
  const canonicalTag = html.match(/<link\b[^>]*rel="canonical"[^>]*>/g) || [];
  if (canonicalTag.length !== 1 || readAttribute(canonicalTag[0], 'href') !== canonical) throw new Error(`Incorrect canonical on ${page}.`);
  if (readMeta(html, 'property', 'og:title', page) !== title) throw new Error(`Open Graph title mismatch on ${page}.`);
  if (readMeta(html, 'property', 'og:description', page) !== description) throw new Error(`Open Graph description mismatch on ${page}.`);
  if (readMeta(html, 'property', 'og:url', page) !== canonical) throw new Error(`Open Graph URL mismatch on ${page}.`);
  if (!readMeta(html, 'property', 'og:image', page).startsWith(`${siteOrigin}/assets/`)) throw new Error(`Open Graph image missing or not hosted on the primary site for ${page}.`);
  if (!readMeta(html, 'name', 'twitter:image', page).startsWith(`${siteOrigin}/assets/`)) throw new Error(`Twitter image missing or not hosted on the primary site for ${page}.`);
  if (readMeta(html, 'name', 'twitter:card', page) !== 'summary_large_image') throw new Error(`Twitter card missing on ${page}.`);
  if (/name="robots"[^>]*content="[^"]*noindex/i.test(html)) throw new Error(`Public page ${page} is unexpectedly noindex.`);
  const schemaTag = html.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!schemaTag) throw new Error(`Structured data missing on ${page}.`);
  const schema = JSON.parse(schemaTag[1]);
  if (schema['@context'] !== 'https://schema.org' || !schema['@graph']?.some((item) => item.url === canonical)) throw new Error(`Structured data URL missing on ${page}.`);
  const schemaUrls = collectSchemaUrls(schema);
  if (!schemaUrls.length || schemaUrls.some((url) => !url.startsWith(siteOrigin))) throw new Error(`Structured data contains a missing or non-primary URL on ${page}.`);
}
const sitemap = readFileSync(join(root, 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (sitemapUrls.length !== requiredPages.length || new Set(sitemapUrls).size !== requiredPages.length) throw new Error(`Sitemap must contain exactly ${requiredPages.length} required public page URLs.`);
if (Object.values(canonicalPages).some((url) => !sitemapUrls.includes(url))) throw new Error('Sitemap is missing a canonical public URL.');
if (sitemapUrls.some((url) => !url.startsWith(siteOrigin))) throw new Error('Sitemap contains a non-primary or unpublished URL.');
const robots = readFileSync(join(root, 'robots.txt'), 'utf8');
if (!/^User-agent:\s*\*/m.test(robots) || !/^Allow:\s*\//m.test(robots) || !robots.includes(`${siteOrigin}/sitemap.xml`)) throw new Error('robots.txt must allow public crawling and identify the primary sitemap.');
if (!readFileSync(join(root, 'build-static.sh'), 'utf8').includes('cp -- robots.txt sitemap.xml favicon.ico dist/')) throw new Error('Static build does not publish robots.txt, sitemap.xml, and favicon.ico.');
if (!statSync(join(root, 'favicon.ico')).isFile()) throw new Error('Favicon file missing.');
const vercelConfig = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'));
const expectedRewrites = ['/path-lab:/path-lab.html', '/dissect:/dissect.html', '/logic-trap:/logic-trap.html'];
const actualRewrites = (vercelConfig.rewrites || []).map((item) => `${item.source}:${item.destination}`);
if (expectedRewrites.some((route) => !actualRewrites.includes(route))) throw new Error('Vercel extensionless project routes are missing.');
const buildScript = readFileSync(join(root, 'build-static.sh'), 'utf8');
if (/netlify\/_redirects|dist\/_redirects/.test(buildScript)) throw new Error('Static build must not publish a redirect from Netlify to another host.');
if (existsSync(join(root, 'netlify', '_redirects'))) throw new Error('Netlify redirect rules must be absent so the site is served directly.');

const atlas = readFileSync(join(root, 'academy.html'), 'utf8');
for (const marker of ['id="pathfinder"', 'id="curriculum"', 'id="module-12"', 'id="request-map"', 'id="scenario-lab"', 'id="glossary"', 'assets/atlas/system-map.svg']) {
  if (!atlas.includes(marker)) throw new Error(`Atlas feature missing: ${marker}`);
}
if ((atlas.match(/class="lesson-card"/g) || []).length !== 12) throw new Error('Atlas should provide exactly 12 lesson cards.');
const atlasScript = readFileSync(join(root, 'academy.js'), 'utf8');
if ((atlasScript.match(/tag:\{en:/g) || []).length !== 4) throw new Error('Atlas should provide four fictional scenario drills.');
for (const marker of ['localStorage', 'renderPath', 'renderFlow', 'renderGlossary', 'filterLessons']) {
  if (!atlasScript.includes(marker)) throw new Error(`Atlas interaction missing: ${marker}`);
}
const notesUi = readFileSync(join(root, 'academy-notes.js'), 'utf8');
const notesDataSource = readFileSync(join(root, 'academy-notes-data.js'), 'utf8');
const notesMatch = notesDataSource.match(/window\.ATLAS_LESSON_NOTES\s*=\s*(\[[\s\S]*\]);\s*$/);
if (!notesMatch) throw new Error('Atlas lesson note data is missing or malformed.');
const lessonNotes = JSON.parse(notesMatch[1]);
if (lessonNotes.length !== 12) throw new Error('Atlas should provide twelve bilingual deep-dive notes.');
const requiredNoteFields = ['walkthrough_ar', 'walkthrough_en', 'example_ar', 'example_en', 'action_ar', 'action_en', 'misconception_ar', 'misconception_en', 'quiz_question_ar', 'quiz_question_en', 'quiz_feedback_ar', 'quiz_feedback_en', 'source_name', 'source_title', 'source_url', 'source_type', 'source_type_ar', 'source_type_en', 'source_why_ar', 'source_why_en', 'source_checked'];
for (let index = 0; index < lessonNotes.length; index += 1) {
  const note = lessonNotes[index];
  const id = String(index + 1).padStart(2, '0');
  if (note.id !== id) throw new Error(`Atlas lesson note sequence is missing module ${id}.`);
  for (const field of requiredNoteFields) {
    if (typeof note[field] !== 'string' || !note[field].trim()) throw new Error(`Atlas lesson ${id} is missing ${field}.`);
  }
  if (!Array.isArray(note.quiz_choices_ar) || note.quiz_choices_ar.length !== 3 || !Array.isArray(note.quiz_choices_en) || note.quiz_choices_en.length !== 3) throw new Error(`Atlas lesson ${id} needs three choices in each language.`);
  if (!Number.isInteger(note.quiz_answer) || note.quiz_answer < 0 || note.quiz_answer > 2) throw new Error(`Atlas lesson ${id} has an invalid quiz answer.`);
  if (!/^https:\/\//.test(note.source_url)) throw new Error(`Atlas lesson ${id} has a non-HTTPS reference.`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(note.source_checked) && !['Not checked', 'لم يتم التحقق مباشرة'].includes(note.source_checked)) throw new Error(`Atlas lesson ${id} has an invalid source-check date.`);
}
for (const marker of ['renderQuiz', 'languagechange', 'reading-width', 'quickcheck-feedback']) {
  if (!notesUi.includes(marker)) throw new Error(`Atlas lesson interaction missing: ${marker}`);
}
const atlasHtml = readFileSync(join(root, 'academy.html'), 'utf8');
for (const asset of ['academy-notes-data.js', 'academy-notes.js', 'id="next-steps"', 'id="reading-width"']) {
  if (!atlasHtml.includes(asset)) throw new Error(`Atlas enhancement missing: ${asset}`);
}
for (const staleUrl of ['https://www.cisa.gov/resources-tools/resources/incident-response-plan-basics', 'https://www.bugcrowd.com/resources/levelup/bug-bounty-programs/']) {
  if (atlas.includes(staleUrl)) throw new Error(`Stale external reference remains: ${staleUrl}`);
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
if (!routes.routes.some((route) => route.path === '/academy.html')) throw new Error('Atlas route missing from manus-routes.json.');
for (const route of routes.routes) {
  const path = route.path === '/' ? 'index.html' : route.path.slice(1);
  if (!statSync(join(root, path)).isFile()) throw new Error(`Route target missing: ${route.path}`);
}

const atlasDocs = join(root, 'docs/digital-security-atlas');
for (const file of ['README.md', 'CURRICULUM.md', 'sources.md', 'ethics-and-safety.md', 'PROJECT-WORKBOOK.md', 'glossary.md', 'diagrams/web-request.mmd']) {
  if (!statSync(join(atlasDocs, file)).isFile()) throw new Error(`Missing Atlas documentation: ${file}`);
}
if (!statSync(join(root, 'assets/atlas/web-request.png')).isFile()) throw new Error('Missing rendered web-request diagram.');
for (const module of ['01-orientation.md', '02-risk.md', '03-accounts.md', '04-deception.md', '05-networks.md', '06-web-request.md', '07-privacy.md', '08-web-security.md', '09-authorized-testing.md', '10-investigation.md', '11-response.md', '12-capstone.md']) {
  const text = readFileSync(join(atlasDocs, 'modules', module), 'utf8');
  if (!text.includes('## Lesson enrichment / تعميق الدرس')) throw new Error(`Lesson enrichment missing from module ${module}`);
}
for (const file of readdirSync(join(atlasDocs, 'modules'))) {
  if (file.endsWith('.md') && readFileSync(join(atlasDocs, 'modules', file), 'utf8').includes('https://wstg.org/')) {
    throw new Error(`Incorrect OWASP WSTG hostname in ${file}`);
  }
}

const localRefs = [...publicText.matchAll(/(?:href|src)="([^"#?]+)(?:\?[^"#]*)?"/g)].map((match) => match[1]);
for (const ref of localRefs) {
  if (/^(https?:|mailto:|javascript:)/.test(ref)) continue;
  if (!statSync(join(root, ref)).isFile()) throw new Error(`Missing local reference: ${ref}`);
}

for (const file of ['README.md', 'profile-readme.md']) {
  const markdown = readFileSync(join(root, file), 'utf8');
  if (!markdown.includes('https://ali-faisal-portfolio.vercel.app/')) throw new Error(`${file} must link to the primary Vercel site.`);
  if (!markdown.includes('https://ali-faisal-portfolio.netlify.app/')) throw new Error(`${file} must retain the previous Netlify URL as a legacy link.`);
  if (markdown.includes('https://ali1nfosec.github.io/ali-faisal-portfolio/')) throw new Error(`${file} must not use GitHub Pages as the canonical public site.`);
  if (!markdown.includes('https://github.com/ali1nfosec/ali-faisal-portfolio')) throw new Error(`${file} must retain the source repository link.`);
  if (/https:\/\/ali1nfosec\.github\.io\/(?:[\s)"'<>]|$)/.test(markdown)) throw new Error(`${file} contains an incorrect short GitHub Pages URL.`);
  for (const path of ['academy.html', 'learning.html', 'glossary.html', 'cv.html', 'CV.pdf', 'roadmap.html']) {
    if (!markdown.includes(`${siteOrigin}/${path}`)) throw new Error(`${file} must link to the official ${path} page or file.`);
  }
}
const cvMarkdown = readFileSync(join(root, 'CV.md'), 'utf8');
if (!cvMarkdown.includes('https://ali-faisal-portfolio.vercel.app/')) throw new Error('CV.md must link to the primary Vercel site.');
if (!cvMarkdown.includes('[Add email]')) throw new Error('CV.md must retain the approved email placeholder when no email is authorized.');
if (cvMarkdown.includes('https://ali1nfosec.github.io/ali-faisal-portfolio/')) throw new Error('CV.md must not link to GitHub Pages as the portfolio.');

const dissectSource = readFileSync(join(root, 'dissect.js'), 'utf8');
for (const marker of ['redirect_parameter_count', 'sensitive_parameter_count', 'dx-reveal-query-values', 'exceededLinkLimit']) {
  if (!dissectSource.includes(marker) && marker !== 'dx-reveal-query-values') throw new Error(`Dissect privacy/limit control missing: ${marker}`);
}
if (!readFileSync(join(root, 'dissect.html'), 'utf8').includes('dx-reveal-query-values')) throw new Error('Dissect query-value reveal control missing.');
if (!readFileSync(join(root, 'logic-trap.html'), 'utf8').includes('no server, database, real requests, or actual concurrency')) throw new Error('Logic Trap simulation scope disclosure missing.');
console.log('Learning portfolio pages, routes, local links, privacy, and public-scope checks passed.');
