import { test, expect } from '@playwright/test';

const correctAnswers = [0, 1, 2, 1];
const scenarioTitles = {
  en: [
    'Your wallet will close in 10 minutes.',
    'A library record shows the wrong member.',
    'The hostname is missing from the program list.',
    'A sign-in alert you did not trigger.'
  ],
  ar: [
    'سيتم إغلاق محفظتك خلال 10 دقائق',
    'سجل مكتبة يعرض عضوًا غيرك',
    'اسم النطاق غير موجود في قائمة البرنامج',
    'تنبيه تسجيل دخول لم تقم به'
  ]
};

async function setLanguage(page, language) {
  const current = await page.locator('html').getAttribute('lang');
  if (current !== language) await page.locator('[data-lang-toggle]').click();
  await expect(page.locator('html')).toHaveAttribute('lang', language);
}

test.beforeEach(async ({ page }) => {
  await page.goto('academy.html');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test('core controls and atlas progress remain usable when localStorage access throws', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      get() { throw new DOMException('Storage disabled', 'SecurityError'); }
    });
  });
  await page.reload();
  await expect(page.locator('main')).toBeVisible();
  await expect(page.locator('#module-01')).toBeAttached();

  await page.locator('[data-lang-toggle]').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('body')).toHaveAttribute('dir', 'rtl');

  const menu = page.locator('.nav-links');
  await page.locator('[data-menu-toggle]').click();
  await expect(menu).toHaveClass(/open/);
  await page.locator('[data-menu-toggle]').click();
  await expect(menu).not.toHaveClass(/open/);

  await page.locator('[data-complete="01"]').click();
  await expect(page.locator('#progress-count')).toContainText('1 / 12');
  await page.locator('.scenario-option').first().click();
  await expect(page.locator('.scenario-feedback')).toBeVisible();
  expect(pageErrors).toEqual([]);
});

test('each scenario can be answered, changed, translated, and scored exactly once in English and Arabic', async ({ page }) => {
  for (const language of ['en', 'ar']) {
    await setLanguage(page, language);
    for (let scenario = 0; scenario < 4; scenario += 1) {
      await expect(page.locator('.scenario-title')).toContainText(scenarioTitles[language][scenario]);
      const correct = correctAnswers[scenario];
      const wrong = (correct + 1) % 3;

      await page.locator('.scenario-option').nth(wrong).click();
      await expect(page.locator('.scenario-feedback')).toBeVisible();
      await expect(page.locator('.scenario-option').nth(wrong)).toBeFocused();
      await expect(page.locator('.scenario-next')).toBeVisible();
      await expect(page.locator('.scenario-option').nth(wrong)).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('#lab-score')).toContainText(scenario === 0 ? '0' : String(scenario));

      const otherLanguage = language === 'en' ? 'ar' : 'en';
      await setLanguage(page, otherLanguage);
      await expect(page.locator('[data-lang-toggle]')).toBeFocused();
      await expect(page.locator('.scenario-title')).toContainText(scenarioTitles[otherLanguage][scenario]);
      await expect(page.locator('.scenario-option').nth(wrong)).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('.scenario-feedback')).toBeVisible();
      await expect(page.locator('.scenario-feedback strong')).toHaveText(otherLanguage === 'ar' ? 'تغذية راجعة للتفكير · لا تُحفظ الإجابات وتختفي عند مغادرة الصفحة أو إعادة تحميلها' : 'Reasoning feedback · answers are not saved and disappear when you leave or reload this page');
      await expect(page.locator('.scenario-feedback span')).toContainText(otherLanguage === 'ar' ? 'هذا الخيار يخلق مخاطر يمكن تجنبها.' : 'This option creates avoidable risk.');
      await expect(page.locator('.scenario-next')).toBeVisible();

      await page.locator('.scenario-option').nth(correct).click();
      await expect(page.locator('.scenario-option').nth(correct)).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('.scenario-feedback')).not.toHaveClass(/caution/);
      await expect(page.locator('#lab-score')).toContainText(String(scenario + 1));

      await page.locator('.scenario-option').nth(wrong).click();
      await expect(page.locator('#lab-score')).toContainText(String(scenario));
      await page.locator('.scenario-option').nth(correct).click();
      await expect(page.locator('#lab-score')).toContainText(String(scenario + 1));
      await setLanguage(page, language);
      await expect(page.locator('.scenario-feedback')).toBeVisible();
      await expect(page.locator('.scenario-feedback strong')).toHaveText(language === 'ar' ? 'تغذية راجعة للتفكير · لا تُحفظ الإجابات وتختفي عند مغادرة الصفحة أو إعادة تحميلها' : 'Reasoning feedback · answers are not saved and disappear when you leave or reload this page');
      await expect(page.locator('.scenario-feedback span')).toContainText(language === 'ar' ? 'هذا هو التصرف الأكثر مسؤولية' : 'This is the most responsible next step');
      await expect(page.locator('.scenario-next')).toBeVisible();
      await expect(page.locator('.scenario-option').nth(correct)).toHaveAttribute('aria-pressed', 'true');

      await page.locator('.scenario-next').click();
      if (scenario < 3) await expect(page.locator('.scenario-title')).toBeFocused();
    }
    await expect(page.locator('.scenario-finish')).toBeVisible();
    await expect(page.locator('#lab-score')).toContainText('4');
    await page.locator('.scenario-next').click();
    await expect(page.locator('.scenario-title')).toContainText(scenarioTitles[language][0]);
    await expect(page.locator('#lab-score')).toContainText('0');
  }
});

test('lesson quick-check answer and feedback survive language changes', async ({ page }) => {
  await page.locator('#module-01 .lesson-main > details > summary').click();
  const choices = page.locator('#module-01 .quickcheck-option');
  await choices.nth(0).click();
  await expect(choices.nth(0)).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#module-01 .quickcheck-feedback')).toBeVisible();
  await setLanguage(page, 'ar');
  await expect(page.locator('#module-01 .quickcheck-option').nth(0)).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#module-01 .quickcheck-feedback')).toBeVisible();
  await expect(page.locator('#module-01 .quickcheck-feedback')).toContainText('أعد النظر في تفاصيل الموقف.');
  await page.locator('#module-01 .quickcheck-option').nth(1).click();
  await expect(page.locator('#module-01 .quickcheck-option').nth(1)).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#module-01 .quickcheck-feedback')).toContainText('الخيار الثاني');
  await setLanguage(page, 'en');
  await expect(page.locator('#module-01 .quickcheck-option').nth(1)).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#module-01 .quickcheck-feedback')).toBeVisible();
  await expect(page.locator('#module-01 .quickcheck-feedback')).toContainText('That choice follows the evidence.');
});

test('lesson progress persists across reload and can be cleared', async ({ page }) => {
  await page.locator('[data-complete="01"]').click();
  await page.locator('[data-complete="04"]').click();
  await expect(page.locator('#progress-count')).toHaveText('2 / 12');
  await page.reload();
  await expect(page.locator('#progress-count')).toHaveText('2 / 12');
  await expect(page.locator('[data-complete="01"]')).toHaveAttribute('aria-pressed', 'true');
  page.once('dialog', dialog => dialog.accept());
  await page.locator('#clear-progress').click();
  await expect(page.locator('#progress-count')).toHaveText('0 / 12');
  await expect(page.locator('[data-complete="01"]')).toHaveAttribute('aria-pressed', 'false');
  await page.reload();
  await expect(page.locator('#progress-count')).toHaveText('0 / 12');
});

test('lesson and glossary searches filter actual cards', async ({ page }) => {
  await page.locator('#lesson-search').fill('bug bounty');
  await expect(page.locator('#module-09')).toBeVisible();
  await expect(page.locator('#module-01')).toBeHidden();
  await expect(page.locator('#lesson-count')).toContainText('1');
  await page.locator('#lesson-search').fill('');
  await expect(page.locator('#module-01')).toBeVisible();
  await setLanguage(page, 'ar');
  await page.locator('#lesson-search').fill('مفتاح مرور');
  await expect(page.locator('#module-03')).toBeVisible();
  await expect(page.locator('#module-01')).toBeHidden();
  await page.locator('#lesson-search').fill('');

  await page.locator('#glossary-search').fill('Passkey');
  await expect(page.locator('#glossary-grid .glossary-card')).toHaveCount(1);
  await expect(page.locator('#glossary-grid')).toContainText('Passkey');
  await page.locator('#glossary-search').fill('مصادقة متعددة العوامل');
  await expect(page.locator('#glossary-grid .glossary-card')).toHaveCount(1);
  await expect(page.locator('#glossary-grid')).toContainText('MFA');
  await page.locator('#glossary-search').fill('لا يوجد مصطلح بهذا الاسم');
  await expect(page.locator('#glossary-grid .glossary-card')).toHaveCount(0);
  await expect(page.locator('#empty-glossary')).toBeVisible();
});

test('web request map advances and reverses between named steps', async ({ page }) => {
  await page.locator('[data-flow="3"]').click();
  await expect(page.locator('#flow-step-title')).toHaveText('TLS / HTTPS');
  await page.locator('#flow-next').click();
  await expect(page.locator('#flow-step-title')).toHaveText('Web service');
  await page.locator('#flow-prev').click();
  await expect(page.locator('#flow-step-title')).toHaveText('TLS / HTTPS');
  await expect(page.locator('[data-flow="3"]')).toHaveAttribute('aria-pressed', 'true');
  await setLanguage(page, 'ar');
  await expect(page.locator('#flow-step-title')).toHaveText('TLS / HTTPS');
});

test('essential controls remain usable on a narrow mobile viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  await expect(page.locator('[data-lang-toggle]')).toBeVisible();
  await expect(page.locator('[data-menu-toggle]')).toBeVisible();
  await expect(page.locator('#lesson-search')).toBeVisible();
  await expect(page.locator('#lab-content .scenario-option').first()).toBeVisible();
  await page.locator('[data-menu-toggle]').click();
  await expect(page.locator('.nav-links')).toHaveClass(/open/);
  await expect(page.locator('[data-menu-toggle]')).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('[data-menu-toggle]')).toHaveAttribute('aria-label', 'Close menu');
  await expect(page.locator('[data-menu-toggle]')).toHaveAttribute('aria-controls', 'primary-navigation');
  await page.locator('[data-menu-toggle]').click();
  await expect(page.locator('.nav-links')).not.toHaveClass(/open/);
  await expect(page.locator('[data-menu-toggle]')).toHaveAttribute('aria-expanded', 'false');
  await page.locator('[data-menu-toggle]').click();
  await page.keyboard.press('Escape');
  await expect(page.locator('.nav-links')).not.toHaveClass(/open/);
  await expect(page.locator('[data-menu-toggle]')).toBeFocused();
  const widths = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth
  }));
  expect(widths.document).toBeLessThanOrEqual(widths.viewport + 1);
  await page.locator('[data-lang-toggle]').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await page.locator('#lab-content .scenario-option').first().click();
  await expect(page.locator('.scenario-feedback')).toBeVisible();
  await expect(page.locator('.scenario-next')).toBeVisible();
});

test('homepage copy and accessible labels follow the selected language', async ({ page }) => {
  await page.goto('index.html');
  await expect(page.locator('.evidence-rail .tag')).toHaveText('Accuracy rule');
  await expect(page.locator('.evidence-rail .card p')).toContainText('Completed means I record it as completed.');
  await page.locator('[data-lang-toggle]').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('.evidence-rail .tag')).toHaveText('قاعدة الدقة');
  await expect(page.locator('.evidence-rail .card p')).toContainText('مكتمل يعني أنني أوثّق إنجازه.');
  await expect(page.locator('.evidence-panel > div > .hero-copy')).toContainText('خطوتي المفيدة التالية ليست مشروعًا للزينة');
  await expect(page.locator('.nav-links')).toHaveAttribute('aria-label', 'التنقل الرئيسي');
  await expect(page.locator('.signal-card')).toHaveAttribute('aria-label', 'حالة التعلم');
});

test('homepage hero bio stays bilingual, split into two paragraphs, and fits mobile', async ({ page }) => {
  await page.goto('index.html');
  await setLanguage(page, 'en');
  const paragraphs = page.locator('.hero-bio .hero-bio-paragraph');
  const english = await paragraphs.evaluateAll(nodes => nodes.map(node => node.getAttribute('data-en')));
  const arabic = await paragraphs.evaluateAll(nodes => nodes.map(node => node.getAttribute('data-ar')));
  expect(english).toHaveLength(2);
  expect(arabic).toHaveLength(2);
  await expect(paragraphs).toHaveText(english);

  await page.locator('[data-lang-toggle]').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(paragraphs).toHaveText(arabic);

  for (const viewport of [{ width: 390, height: 844 }, { width: 1280, height: 900 }]) {
    await page.setViewportSize(viewport);
    const widths = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      section: document.querySelector('.hero-bio').getBoundingClientRect().width
    }));
    expect(widths.document).toBeLessThanOrEqual(widths.viewport + 1);
    expect(widths.section).toBeLessThanOrEqual(widths.viewport + 1);
  }
});

const learningRoutes = [
  { key: 'protect', modules: ['03', '04', '07', '11'] },
  { key: 'understand', modules: ['01', '05', '06', '02'] },
  { key: 'test', modules: ['01', '02', '05', '06', '08', '09'] },
  { key: 'investigate', modules: ['01', '02', '03', '04', '07', '10', '11'] }
];

test('all four learning routes match published lesson headings and retain selection across languages', async ({ page }) => {
  for (const language of ['en', 'ar']) {
    await setLanguage(page, language);
    await expect(page.locator('html')).toHaveAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
    await expect(page.locator('.path-chooser')).toHaveAttribute(
      'aria-label', language === 'ar' ? 'اختر مجال اهتمامك' : 'Choose a learning interest'
    );
    for (const route of learningRoutes) {
      await page.locator(`.path-choice[data-path="${route.key}"]`).click();
      await expect(page.locator(`.path-choice[data-path="${route.key}"]`)).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('.path-choice[aria-pressed="true"]')).toHaveCount(1);
      await expect(page.locator('#path-result')).toHaveAttribute('data-path', route.key);
      await expect(page.locator('.path-result-title')).not.toBeEmpty();
      await expect(page.locator('.path-result-why')).not.toBeEmpty();
      const steps = page.locator('#path-result .path-step');
      await expect(steps).toHaveCount(route.modules.length);
      await expect(page.locator('#path-result .path-transition')).toHaveCount(route.modules.length - 1);

      for (let index = 0; index < route.modules.length; index += 1) {
        const id = route.modules[index];
        const step = steps.nth(index);
        const link = step.locator('.path-lesson-link');
        const actualTitle = await page.locator(`#module-${id} .lesson-main h3`).getAttribute(`data-${language}`);
        await expect(step).toHaveAttribute('data-module', id);
        await expect(link).toHaveAttribute('href', `#module-${id}`);
        await expect(link).toHaveText(actualTitle);
        await expect(step.locator('.path-benefit')).not.toBeEmpty();
        await expect(step.locator('.path-prerequisites')).not.toBeEmpty();
      }
      await expect(page.locator('.path-start')).toHaveAttribute('href', `#module-${route.modules[0]}`);

      const otherLanguage = language === 'en' ? 'ar' : 'en';
      await setLanguage(page, otherLanguage);
      await expect(page.locator(`.path-choice[data-path="${route.key}"]`)).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('#path-result')).toHaveAttribute('data-path', route.key);
      const firstId = route.modules[0];
      await expect(page.locator('.path-lesson-link').first()).toHaveText(
        await page.locator(`#module-${firstId} .lesson-main h3`).getAttribute(`data-${otherLanguage}`)
      );
      await setLanguage(page, language);
    }
  }
});

test('direct route links and the start button open lessons hidden by a prior search', async ({ page }) => {
  await page.locator('.path-choice[data-path="protect"]').click();
  await page.locator('#lesson-search').fill('bug bounty');
  await expect(page.locator('#module-03')).toBeHidden();
  await page.locator('#path-result .path-lesson-link[href="#module-03"]').click();
  await expect(page.locator('#lesson-search')).toHaveValue('');
  await expect(page.locator('#module-03')).toBeVisible();
  await expect(page.locator('#module-03 .lesson-main > details')).toHaveJSProperty('open', true);
  await expect(page).toHaveURL(/#module-03$/);

  await page.locator('.path-choice[data-path="understand"]').click();
  await page.locator('#lesson-search').fill('bug bounty');
  await expect(page.locator('#module-01')).toBeHidden();
  await page.locator('.path-start').click();
  await expect(page.locator('#lesson-search')).toHaveValue('');
  await expect(page.locator('#module-01')).toBeVisible();
  await expect(page.locator('#module-01 .lesson-main > details')).toHaveJSProperty('open', true);
  await expect(page).toHaveURL(/#module-01$/);
});

test('mobile path selection is stable and respects reduced motion while bringing the result into view', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.evaluate(() => {
    window.__pathScrollCalls = [];
    const original = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = function (options) {
      if (this.id === 'path-result') window.__pathScrollCalls.push(options);
      return original.call(this, options);
    };
  });
  await page.locator('#pathfinder').scrollIntoViewIfNeeded();
  await page.locator('.path-choice[data-path="investigate"]').click();
  await expect(page.locator('.path-choice[data-path="investigate"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.path-choice[aria-pressed="true"]')).toHaveCount(1);
  await page.waitForFunction(() => window.__pathScrollCalls.length > 0);
  expect(await page.evaluate(() => window.__pathScrollCalls.at(-1)?.behavior)).toBe('auto');
  await setLanguage(page, 'ar');
  await expect(page.locator('.path-choice[data-path="investigate"]')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('.path-choice[data-path="test"]').click();
  await expect(page.locator('.path-choice[data-path="test"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.path-choice[aria-pressed="true"]')).toHaveCount(1);
  await expect(page.locator('#path-result')).toHaveAttribute('data-path', 'test');
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport + 1);
  const finalLessonLink = page.locator('#path-result .path-step').last().locator('.path-lesson-link');
  await finalLessonLink.scrollIntoViewIfNeeded();
  expect(await finalLessonLink.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
    return element === hit || element.contains(hit);
  })).toBe(true);
  await finalLessonLink.click();
  await expect(page).toHaveURL(/#module-09$/);
});

test('all public pages expose distinct primary SEO metadata and the published sitemap endpoints', async ({ page }) => {
  const pages = [
    ['index.html', 'https://ali-faisal-portfolio.vercel.app/'],
    ['learning.html', 'https://ali-faisal-portfolio.vercel.app/learning.html'],
    ['academy.html', 'https://ali-faisal-portfolio.vercel.app/academy.html'],
    ['glossary.html', 'https://ali-faisal-portfolio.vercel.app/glossary.html'],
    ['cv.html', 'https://ali-faisal-portfolio.vercel.app/cv.html'],
    ['roadmap.html', 'https://ali-faisal-portfolio.vercel.app/roadmap.html'],
    ['path-lab.html', 'https://ali-faisal-portfolio.vercel.app/path-lab.html'],
    ['dissect.html', 'https://ali-faisal-portfolio.vercel.app/dissect.html'],
    ['logic-trap.html', 'https://ali-faisal-portfolio.vercel.app/logic-trap.html']
  ];
  const titles = new Set();
  const descriptions = new Set();
  for (const [path, canonical] of pages) {
    await page.goto(path);
    const metadata = await page.evaluate(() => {
      const getMeta = (selector) => document.querySelectorAll(selector)[0]?.content || '';
      const scripts = [...document.querySelectorAll('script[type="application/ld+json"]')];
      return {
        lang: document.documentElement.lang,
        dir: document.documentElement.dir,
        title: document.title,
        description: getMeta('meta[name="description"]'),
        canonical: document.querySelector('link[rel="canonical"]')?.href || '',
        ogTitle: getMeta('meta[property="og:title"]'),
        ogDescription: getMeta('meta[property="og:description"]'),
        ogUrl: getMeta('meta[property="og:url"]'),
        ogImage: getMeta('meta[property="og:image"]'),
        twitterImage: getMeta('meta[name="twitter:image"]'),
        twitterCard: getMeta('meta[name="twitter:card"]'),
        schemas: scripts.map((script) => JSON.parse(script.textContent))
      };
    });
    expect(metadata.lang).toBe('en');
    expect(metadata.dir).toBe('ltr');
    expect(metadata.title.length).toBeGreaterThan(24);
    expect(metadata.title.length).toBeLessThan(71);
    expect(titles.has(metadata.title)).toBe(false);
    expect(metadata.description.length).toBeGreaterThan(49);
    expect(metadata.description.length).toBeLessThan(161);
    expect(descriptions.has(metadata.description)).toBe(false);
    titles.add(metadata.title);
    descriptions.add(metadata.description);
    expect(metadata.canonical).toBe(canonical);
    expect(metadata.ogTitle).toBe(metadata.title);
    expect(metadata.ogDescription).toBe(metadata.description);
    expect(metadata.ogUrl).toBe(canonical);
    expect(metadata.ogImage).toMatch(/^https:\/\/ali-faisal-portfolio\.vercel\.app\/assets\//);
    expect(metadata.twitterImage).toBe(metadata.ogImage);
    expect(metadata.twitterCard).toBe('summary_large_image');
    expect(metadata.schemas).toHaveLength(1);
    expect(metadata.schemas[0]['@context']).toBe('https://schema.org');
    expect(metadata.schemas[0]['@graph'].some((item) => item.url === canonical)).toBe(true);
    const schemaUrls = metadata.schemas[0]['@graph'].flatMap((item) => [item['@id'], item.url].filter(Boolean));
    expect(schemaUrls.length).toBeGreaterThan(0);
    expect(schemaUrls.every((url) => url.startsWith('https://ali-faisal-portfolio.vercel.app'))).toBe(true);
  }

  const [robotsResponse, sitemapResponse] = await Promise.all([
    page.request.get(new URL('robots.txt', page.url()).href),
    page.request.get(new URL('sitemap.xml', page.url()).href)
  ]);
  expect(robotsResponse.status()).toBe(200);
  expect(sitemapResponse.status()).toBe(200);
  expect(await robotsResponse.text()).toContain('https://ali-faisal-portfolio.vercel.app/sitemap.xml');
  const sitemap = await sitemapResponse.text();
  for (const [, canonical] of pages) expect(sitemap).toContain(`<loc>${canonical}</loc>`);
});

test('all public pages remain usable without horizontal overflow at desktop and mobile widths', async ({ page }) => {
  const pages = ['index.html', 'learning.html', 'academy.html', 'glossary.html', 'cv.html', 'roadmap.html', 'path-lab.html', 'dissect.html', 'logic-trap.html'];
  const pageErrors = [];
  const failedResponses = [];
  const localOrigin = new URL(process.env.BASE_URL || 'http://127.0.0.1:4173/').origin;
  page.on('pageerror', error => pageErrors.push(error.message));
  page.on('response', response => {
    if (new URL(response.url()).origin === localOrigin && response.status() >= 400) failedResponses.push(`${response.status()} ${response.url()}`);
  });
  for (const viewport of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewport);
    for (const route of pages) {
      await page.goto(route);
      await expect(page.locator('main')).toBeVisible();
      const geometry = await page.evaluate(() => ({
        viewportWidth: document.documentElement.clientWidth,
        documentWidth: document.documentElement.scrollWidth
      }));
      expect(geometry.documentWidth).toBeLessThanOrEqual(geometry.viewportWidth + 1);
    }
  }
  expect(pageErrors).toEqual([]);
  expect(failedResponses).toEqual([]);
});


test('Dissect parses locally, explains URL anatomy, redacts reports, and stays usable in Arabic on mobile', async ({ page }) => {
  const pageErrors = [];
  await page.goto('dissect.html');
  const localOrigin = new URL(page.url()).origin;
  const externalRequests = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  page.on('request', request => {
    if (new URL(request.url()).origin !== localOrigin) externalRequests.push(request.url());
  });

  await page.locator('#dx-message').fill('https://portal.example.co.uk/login?next=%2Fhome&token=sample-secret&campaign=private-campaign#fragment-value https://signin.example.test/a');
  await expect(page.locator('#dx-results')).toBeVisible();
  await expect(page.locator('.dx-url-card')).toHaveCount(2);
  await page.locator('.dx-anatomy').first().locator('summary').click();
  await expect(page.locator('.dx-url-card').first().locator('.dx-parts')).toContainText('example.co.uk');
  await expect(page.locator('#dx-url-results')).toContainText('[query value hidden]');
  await expect(page.locator('#dx-url-results')).not.toContainText('sample-secret');
  await expect(page.locator('#dx-url-results a')).toHaveCount(0);

  await page.locator('#dx-reveal-query-values').check();
  await expect(page.locator('#dx-url-results')).toContainText('sample-secret');
  await expect(page.locator('#dx-url-results')).toContainText('private-campaign');
  await page.locator('#dx-reveal-query-values').uncheck();
  await expect(page.locator('#dx-url-results')).not.toContainText('sample-secret');
  await page.locator('.dx-report-details summary').click();
  await page.evaluate(() => {
    window.__copiedReport = '';
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async text => { window.__copiedReport = text; } } });
  });
  await page.locator('#dx-copy-json').click();
  await expect(page.locator('#dx-copy-status')).toContainText('Report copied');
  const copied = await page.evaluate(() => window.__copiedReport);
  expect(copied).toContain('"schema_version": "1.1"');
  expect(copied).not.toContain('sample-secret');
  for (const privatePart of ['portal.example.co.uk', '/login', 'next', 'token', 'private-campaign', 'fragment-value']) expect(copied).not.toContain(privatePart);
  await page.locator('#dx-include-full').check();
  await page.locator('#dx-copy-json').click();
  const fullCopied = await page.evaluate(() => window.__copiedReport);
  expect(fullCopied).toContain('sample-secret');
  expect(fullCopied).toContain('portal.example.co.uk');
  expect(fullCopied).toContain('#fragment-value');

  await setLanguage(page, 'ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('.dx-anatomy summary').first()).toHaveText('اعرض أجزاء الرابط واحدًا واحدًا');
  await page.locator('#dx-trap-answer').selectOption('example.test');
  await page.locator('#dx-trap-check').click();
  await expect(page.locator('#dx-trap-feedback')).toContainText('صحيح');

  await page.locator('#dx-app-purpose').fill('photo editor');
  await page.locator('#dx-app-permissions').fill('camera');
  await page.locator('#dx-app-review').click();
  await page.locator('#dx-trap-answer').selectOption('example.test');
  await page.locator('#dx-trap-check').click();
  await page.locator('#dx-clear').click();
  await expect(page.locator('#dx-results')).toBeHidden();
  await expect(page.locator('#dx-url-results')).toBeEmpty();
  await expect(page.locator('#dx-message-results')).toBeEmpty();
  await expect(page.locator('#dx-grade')).toBeEmpty();
  await expect(page.locator('#dx-message')).toHaveValue('');
  await expect(page.locator('#dx-reveal-query-values')).not.toBeChecked();
  await expect(page.locator('#dx-include-full')).not.toBeChecked();
  await expect(page.locator('#dx-app-purpose')).toHaveValue('');
  await expect(page.locator('#dx-app-permissions')).toHaveValue('');
  await expect(page.locator('#dx-trap-answer')).toHaveValue('');
  await expect(page.locator('#dx-trap-feedback')).toBeEmpty();
  await expect(page.locator('#dx-app-output')).toContainText('أدخل التفاصيل');
  await expect(page.locator('#dx-status')).toBeEmpty();
  await expect(page.locator('#dx-copy-status')).toBeEmpty();
  await expect(page.locator('#dx-char-count')).toHaveText('0 / 12,000');
  await page.locator('#dx-message').fill('https://example.test:99999/');
  await expect(page.locator('#dx-grade')).toContainText('غير مكتمل أو غير صالح');
  const tenLinks = Array.from({length: 10}, (_, index) => `https://host${index}.example.test/`).join(' ');
  await page.locator('#dx-message').fill(tenLinks);
  await expect(page.locator('#dx-status')).toBeEmpty();
  const elevenLinks = Array.from({length: 11}, (_, index) => `https://host${index}.example.test/`).join(' ');
  await page.locator('#dx-message').fill(elevenLinks);
  await expect(page.locator('#dx-status')).toContainText('أكثر من 10');
  await expect(page.locator('.dx-url-card')).toHaveCount(10);
  await page.setViewportSize({ width: 390, height: 844 });
  const geometry = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, document: document.documentElement.scrollWidth }));
  expect(geometry.document).toBeLessThanOrEqual(geometry.viewport + 1);
  expect(externalRequests).toEqual([]);
  expect(pageErrors).toEqual([]);
});

test('Logic Trap simulates weak and protected rules, request races, Inspect, and Arabic mobile layout', async ({ page }) => {
  const pageErrors = [];
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('logic-trap.html');
  page.on('pageerror', error => pageErrors.push(error.message));
  await expect(page.locator('#store-result')).toContainText('Fictional weak-rule example');
  await page.locator('#store-quantity').fill('-1');
  await expect(page.locator('#store-result')).toContainText('Fictional weak-rule example');
  await page.locator('input[name="mode"][value="secure"]').check();
  await expect(page.locator('#store-result')).toContainText('quantity must be a whole number greater than zero');

  await page.locator('#booking-reset').click();
  await page.locator('#booking-skip').click();
  await expect(page.locator('#booking-result')).toContainText('blocks');
  await page.locator('#request-count').selectOption('3');
  await page.locator('#run-requests').click();
  await expect(page.locator('#atomic-result')).toContainText('Defensive-rule example');
  await expect(page.locator('#idempotency-result')).toContainText('share key LT-7');
  await page.locator('#inspect-scenario').selectOption('race');
  await expect(page.locator('#inspect-flow li')).toHaveCount(4);
  await expect(page.locator('#inspect-flow')).toContainText('A real service may combine');
  await expect(page.locator('.lt-hero-note')).toContainText('no real system is tested or defended');
  await page.locator('#check-challenge').click();
  await expect(page.locator('#challenge-feedback')).toContainText('Choose an answer for all three');

  await setLanguage(page, 'ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('#mode-caption')).toContainText('قواعد مقترحة');
  await expect(page.locator('#inspect-flow li')).toHaveCount(4);
  await expect(page.locator('#inspect-flow')).toContainText('قاعدة تصميم للنظر فيها');
  await expect(page.locator('.lt-hero-note')).toContainText('ولا يجري اختبار نظام حقيقي أو الدفاع عنه');
  const geometry = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, document: document.documentElement.scrollWidth }));
  expect(geometry.document).toBeLessThanOrEqual(geometry.viewport + 1);
  expect(pageErrors).toEqual([]);
});
