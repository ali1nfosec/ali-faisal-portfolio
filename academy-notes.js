(() => {
  'use strict';

  const notes = window.ATLAS_LESSON_NOTES || [];
  const copy = {
    en: {
      readCloser: 'A closer look',
      fieldNote: 'FIELD NOTE',
      how: 'How the pieces connect',
      example: 'Fictional example',
      action: 'Try this on your own',
      misconception: 'A common mix-up',
      quickCheck: 'Check your reasoning',
      correct: 'That choice follows the evidence.',
      revisit: 'Take another look at the situation.',
      sourceLabel: 'Selected reference',
      referenceType: 'Reference type',
      checked: 'Page checked',
      notChecked: 'Direct page check not confirmed',
      whySource: 'Why this source',
      moreSources: 'Other references from this lesson',
      sourceCount: 'additional links',
      lessonGroup: 'Lesson quick check',
      pickOne: 'Choose the response that best fits the situation.'
    },
    ar: {
      readCloser: 'تأمل الفكرة عن قرب',
      fieldNote: 'ملاحظة من الدرس',
      how: 'كيف ترتبط الأجزاء؟',
      example: 'مثال افتراضي',
      action: 'جرّب ذلك بنفسك',
      misconception: 'التباس شائع',
      quickCheck: 'اختبر طريقة تفكيرك',
      correct: 'هذا الاختيار ينسجم مع المعطيات.',
      revisit: 'أعد النظر في تفاصيل الموقف.',
      sourceLabel: 'مرجع مختار',
      referenceType: 'نوع المرجع',
      checked: 'تاريخ التحقق من الصفحة',
      notChecked: 'لم يتأكد فتح الصفحة مباشرة',
      whySource: 'لماذا اخترنا هذا المصدر؟',
      moreSources: 'مراجع أخرى أُرفقت بهذا الدرس',
      sourceCount: 'روابط إضافية',
      lessonGroup: 'سؤال سريع عن الدرس',
      pickOne: 'اختر التصرف الأقرب إلى ما يقتضيه الموقف.'
    }
  };

  const lang = () => window.siteLang === 'ar' ? 'ar' : 'en';
  const byId = (id) => document.getElementById(id);
  const make = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  };
  const safeUrl = (value) => {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' ? url.href : '';
    } catch {
      return '';
    }
  };

  function compactExistingSources(content, primaryUrl) {
    const old = content.querySelector('.lesson-sources');
    if (!old || old.dataset.compacted === 'true') return;
    const links = [...old.querySelectorAll('a')].filter((link) => {
      const current = safeUrl(link.href);
      const primary = safeUrl(primaryUrl);
      return current && current !== primary;
    });
    if (!links.length) {
      old.remove();
      return;
    }
    const details = document.createElement('details');
    details.className = 'lesson-more-sources';
    details.dataset.count = String(links.length);
    const summary = document.createElement('summary');
    details.append(summary);
    const list = make('div', 'lesson-more-sources-list');
    links.forEach((link) => list.append(link.cloneNode(true)));
    details.append(list);
    old.replaceWith(details);
  }

  function addTextBlock(parent, label, value, extraClass = '') {
    const block = make('div', `deepening-block${extraClass ? ` ${extraClass}` : ''}`);
    block.append(make('span', '', label), make('p', '', value));
    parent.append(block);
    return block;
  }

  const chosenAnswers = new Map();

  function renderQuiz(host, note, words, language) {
    const quiz = make('section', 'lesson-quickcheck');
    const heading = make('h5', '', words.quickCheck);
    const question = make('p', 'quickcheck-question', note[`quiz_question_${language}`]);
    const group = make('div', 'quickcheck-options');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', words.lessonGroup);
    const feedback = make('p', 'quickcheck-feedback');
    feedback.setAttribute('role', 'status');
    feedback.setAttribute('aria-live', 'polite');
    feedback.hidden = true;
    const letters = ['A', 'B', 'C'];

    const update = (selected) => {
      chosenAnswers.set(note.id, selected);
      [...group.querySelectorAll('button')].forEach((button, index) => {
        button.setAttribute('aria-pressed', String(index === selected));
        button.classList.toggle('selected', index === selected);
      });
      const isCorrect = selected === note.quiz_answer;
      feedback.classList.toggle('incorrect', !isCorrect);
      feedback.textContent = `${isCorrect ? words.correct : words.revisit} ${note[`quiz_feedback_${language}`]}`;
      feedback.hidden = false;
    };

    note[`quiz_choices_${language}`].forEach((choice, index) => {
      const button = make('button', 'quickcheck-option');
      button.type = 'button';
      button.setAttribute('aria-pressed', 'false');
      button.append(make('span', 'quickcheck-marker', letters[index]), make('span', '', choice));
      button.addEventListener('click', () => update(index));
      group.append(button);
    });
    quiz.append(heading, question, group, feedback);
    host.append(quiz);

    if (chosenAnswers.has(note.id)) update(chosenAnswers.get(note.id));
  }

  function renderSource(host, note, words, language) {
    const card = make('section', 'lesson-source-card');
    const sourceHeading = make('div');
    sourceHeading.append(make('span', '', words.sourceLabel));
    const title = make('h5');
    const url = safeUrl(note.source_url);
    if (url) {
      const link = make('a', '', note.source_title);
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      title.append(link);
    } else {
      title.textContent = note.source_title;
    }
    sourceHeading.append(title);

    const detail = make('div');
    const sourceType = note[`source_type_${language}`] || note.source_type;
    const name = make('p', 'lesson-source-name', `${note.source_name} · ${words.referenceType}: ${sourceType}`);
    const rationale = make('p', 'lesson-source-rationale', note[`source_why_${language}`]);
    detail.append(name, make('p', '', words.whySource), rationale);

    const metaText = /^\d{4}-\d{2}-\d{2}$/.test(note.source_checked)
      ? `${words.checked}: ${note.source_checked}`
      : words.notChecked;
    const meta = make('p', 'lesson-source-meta', metaText);
    card.append(sourceHeading, detail, meta);
    host.append(card);
  }

  function renderLesson(card, note, language) {
    const content = card.querySelector('.lesson-content');
    if (!content) return;
    compactExistingSources(content, note.source_url);
    content.querySelector('.lesson-deepening')?.remove();

    const words = copy[language];
    const panel = make('section', 'lesson-deepening');
    panel.setAttribute('aria-label', words.readCloser);
    const heading = make('div', 'deepening-heading');
    heading.append(make('h4', '', words.readCloser), make('span', '', `${words.fieldNote} · ${note.id}`));
    const grid = make('div', 'deepening-grid');
    addTextBlock(grid, words.how, note[`walkthrough_${language}`]);
    addTextBlock(grid, words.example, note[`example_${language}`], 'example');
    const practice = make('div', 'deepening-practice');
    addTextBlock(practice, words.action, note[`action_${language}`]);
    addTextBlock(practice, words.misconception, note[`misconception_${language}`], 'misconception');
    panel.append(heading, grid, practice);
    renderQuiz(panel, note, words, language);
    renderSource(panel, note, words, language);
    content.append(panel);

    const more = content.querySelector('.lesson-more-sources');
    if (more) {
      const summary = more.querySelector('summary');
      if (summary) summary.textContent = `${words.moreSources} · ${more.dataset.count} ${words.sourceCount}`;
    }
  }

  function setReadingControls(language) {
    const words = language === 'ar'
      ? { smaller: 'صغّر نص الدرس', larger: 'كبّر نص الدرس', wide: 'وسّع عرض القراءة', narrow: 'أعد عرض القراءة المعتاد' }
      : { smaller: 'Make lesson text smaller', larger: 'Make lesson text larger', wide: 'Wider reading column', narrow: 'Return to standard reading width' };
    document.querySelector('.reading-tools')?.setAttribute('aria-label', language === 'ar' ? 'خيارات القراءة' : 'Reading preferences');
    byId('reading-smaller')?.setAttribute('aria-label', words.smaller);
    byId('reading-larger')?.setAttribute('aria-label', words.larger);
    const width = byId('reading-width');
    if (width) width.textContent = document.getElementById('lesson-stack')?.classList.contains('reading-wide') ? words.narrow : words.wide;
  }

  let readerScale = 1;
  function initReadingControls() {
    const stack = byId('lesson-stack');
    const output = byId('reading-size');
    const applyScale = () => {
      if (stack) stack.style.setProperty('--reader-scale', String(readerScale));
      if (output) output.textContent = `${Math.round(readerScale * 100)}%`;
    };
    byId('reading-smaller')?.addEventListener('click', () => {
      readerScale = Math.max(.9, Math.round((readerScale - .1) * 10) / 10);
      applyScale();
    });
    byId('reading-larger')?.addEventListener('click', () => {
      readerScale = Math.min(1.3, Math.round((readerScale + .1) * 10) / 10);
      applyScale();
    });
    byId('reading-width')?.addEventListener('click', (event) => {
      if (!stack) return;
      const active = stack.classList.toggle('reading-wide');
      event.currentTarget.setAttribute('aria-pressed', String(active));
      setReadingControls(lang());
    });
    applyScale();
    setReadingControls(lang());
  }

  function init() {
    if (notes.length) {
      const byModule = new Map(notes.map((note) => [String(note.id).padStart(2, '0'), note]));
      document.querySelectorAll('.lesson-card[data-module]').forEach((card) => {
        const note = byModule.get(card.dataset.module);
        if (note) renderLesson(card, note, lang());
      });
    }
    initReadingControls();
    window.addEventListener('languagechange', (event) => {
      const language = event.detail?.lang === 'ar' ? 'ar' : 'en';
      document.querySelectorAll('.lesson-card[data-module]').forEach((card) => {
        const note = notes.find((entry) => String(entry.id).padStart(2, '0') === card.dataset.module);
        if (note) renderLesson(card, note, language);
      });
      setReadingControls(language);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
