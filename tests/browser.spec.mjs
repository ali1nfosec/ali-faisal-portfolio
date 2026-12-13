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

test('each scenario can be answered, changed, translated, and scored exactly once in English and Arabic', async ({ page }) => {
  for (const language of ['en', 'ar']) {
    await setLanguage(page, language);
    for (let scenario = 0; scenario < 4; scenario += 1) {
      await expect(page.locator('.scenario-title')).toContainText(scenarioTitles[language][scenario]);
      const correct = correctAnswers[scenario];
      const wrong = (correct + 1) % 3;

      await page.locator('.scenario-option').nth(wrong).click();
      await expect(page.locator('.scenario-feedback')).toBeVisible();
      await expect(page.locator('.scenario-next')).toBeVisible();
      await expect(page.locator('.scenario-option').nth(wrong)).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('#lab-score')).toContainText(scenario === 0 ? '0' : String(scenario));

      const otherLanguage = language === 'en' ? 'ar' : 'en';
      await setLanguage(page, otherLanguage);
      await expect(page.locator('.scenario-title')).toContainText(scenarioTitles[otherLanguage][scenario]);
      await expect(page.locator('.scenario-option').nth(wrong)).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('.scenario-feedback')).toBeVisible();
      await expect(page.locator('.scenario-feedback strong')).toHaveText(otherLanguage === 'ar' ? 'راجع المخاطر' : 'Reconsider the risk');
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
      await expect(page.locator('.scenario-feedback strong')).toHaveText(language === 'ar' ? 'تفكير مسؤول' : 'Good reasoning');
      await expect(page.locator('.scenario-feedback span')).toContainText(language === 'ar' ? 'هذا هو التصرف الأكثر مسؤولية' : 'This is the most responsible next step');
      await expect(page.locator('.scenario-next')).toBeVisible();
      await expect(page.locator('.scenario-option').nth(correct)).toHaveAttribute('aria-pressed', 'true');

      await page.locator('.scenario-next').click();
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
  await page.locator('[data-menu-toggle]').click();
  await expect(page.locator('.nav-links')).not.toHaveClass(/open/);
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
