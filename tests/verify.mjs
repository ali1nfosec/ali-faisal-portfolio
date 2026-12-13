import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const requiredPages = ['index.html', 'learning.html', 'academy.html', 'cv.html', 'glossary.html', 'roadmap.html'];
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

console.log('Learning portfolio pages, routes, local links, and public-scope checks passed.');
