const QUESTIONS = [
  {
    text: 'أكثر ما يجعلك تشعر/ين بالحب من الطرف الآخر:',
    options: [
      { value: 'A', label: 'A', text: 'لمسة حانية' },
      { value: 'B', label: 'B', text: 'عبارة صادقة' },
      { value: 'C', label: 'C', text: 'وقت بلا مقاطعات' },
      { value: 'D', label: 'D', text: 'هدية رمزية' },
      { value: 'E', label: 'E', text: 'أنه ينجز عنك أمرًا متعبًا' }
    ]
  },
  {
    text: 'عندما تتعب/ين بعد يوم طويل، ما الذي يريحك؟',
    options: [
      { value: 'A', label: 'A', text: 'حضن صامت' },
      { value: 'B', label: 'B', text: 'كلمات تقدير' },
      { value: 'C', label: 'C', text: 'جلسة هادئة معًا' },
      { value: 'D', label: 'D', text: 'مفاجأة بسيطة' },
      { value: 'E', label: 'E', text: 'إعداد وجبة/مهمة بدلًا عنك' }
    ]
  },
  {
    text: 'في المناسبات، أكثر ما تنتظره:',
    options: [
      { value: 'A', label: 'A', text: 'سلام دافئ' },
      { value: 'B', label: 'B', text: 'رسالة حب جميلة' },
      { value: 'C', label: 'C', text: 'موعد خاص' },
      { value: 'D', label: 'D', text: 'هدية معبرة' },
      { value: 'E', label: 'E', text: 'ترتيبات مُسبقة تُريحك' }
    ]
  },
  {
    text: 'عند الخلاف، ما الذي يُصلح الأجواء أسرع؟',
    options: [
      { value: 'A', label: 'A', text: 'مصافحة وملامسة مطمئنة' },
      { value: 'B', label: 'B', text: 'اعتذار واضح' },
      { value: 'C', label: 'C', text: 'حديث بهدوء ووقت' },
      { value: 'D', label: 'D', text: 'لفتة لطيفة' },
      { value: 'E', label: 'E', text: 'مبادرة عملية لحل المشكلة' }
    ]
  },
  {
    text: 'إحساسك بالتقدير يرتفع عندما:',
    options: [
      { value: 'A', label: 'A', text: 'يُمسك يدك' },
      { value: 'B', label: 'B', text: 'يمدحك بصدق' },
      { value: 'C', label: 'C', text: 'يخصص لك وقتًا ثابتًا' },
      { value: 'D', label: 'D', text: 'يجلب شيئًا تحبه' },
      { value: 'E', label: 'E', text: 'يتطوع بمهمة عنك' }
    ]
  },
  {
    text: 'أجمل ذكرى لديك عادة ترتبط بـ:',
    options: [
      { value: 'A', label: 'A', text: 'قرب جسدي حنون' },
      { value: 'B', label: 'B', text: 'كلمة أثّرت بك' },
      { value: 'C', label: 'C', text: 'رحلة أو نزهة طويلة' },
      { value: 'D', label: 'D', text: 'هدية لها قصة' },
      { value: 'E', label: 'E', text: 'موقف خدمي لا يُنسى' }
    ]
  },
  {
    text: 'عندما تكون منشغلًا، ما الذي لا تريد أن يفوتك من الشريك؟',
    options: [
      { value: 'A', label: 'A', text: 'لمسة مرور سريعة' },
      { value: 'B', label: 'B', text: 'رسالة قصيرة حلوة' },
      { value: 'C', label: 'C', text: 'موعدكما الأسبوعي' },
      { value: 'D', label: 'D', text: 'مفاجأة صغيرة على المكتب' },
      { value: 'E', label: 'E', text: 'تحمّل بعض أعبائك' }
    ]
  },
  {
    text: 'في بداية العلاقة، ما الذي شدّك أكثر؟',
    options: [
      { value: 'A', label: 'A', text: 'الكاريزما واللمسات اللطيفة' },
      { value: 'B', label: 'B', text: 'طريقة الحديث' },
      { value: 'C', label: 'C', text: 'الاهتمام بالحضور' },
      { value: 'D', label: 'D', text: 'الذوق في الإهداء' },
      { value: 'E', label: 'E', text: 'الاعتمادية والمواقف' }
    ]
  },
  {
    text: 'لو شعرت بالبعد، ما الذي يعيدك للشعور بالأمان؟',
    options: [
      { value: 'A', label: 'A', text: 'عناق طويل' },
      { value: 'B', label: 'B', text: 'سماع “أحبك وأقدّرك”' },
      { value: 'C', label: 'C', text: 'يوم كامل معًا' },
      { value: 'D', label: 'D', text: 'تذكار رمزي' },
      { value: 'E', label: 'E', text: 'ترتيب أمورك المرهِقة' }
    ]
  },
  {
    text: 'أجمل مفاجأة هي:',
    options: [
      { value: 'A', label: 'A', text: 'تدليك بسيط للكتفين' },
      { value: 'B', label: 'B', text: 'خطاب/مذكرة حب' },
      { value: 'C', label: 'C', text: 'خطة يوم ممتع' },
      { value: 'D', label: 'D', text: 'باقة/كتاب تحبّه' },
      { value: 'E', label: 'E', text: 'إنهاء قائمة مهامك' }
    ]
  },
  {
    text: 'لتُظهر حبك غالبًا أنت تميل إلى:',
    options: [
      { value: 'A', label: 'A', text: 'لمس كتفه/ا' },
      { value: 'B', label: 'B', text: 'قول كلمات دعم' },
      { value: 'C', label: 'C', text: 'اقتراح وقت مشترك' },
      { value: 'D', label: 'D', text: 'شراء هدية' },
      { value: 'E', label: 'E', text: 'القيام بخدمة' }
    ]
  },
  {
    text: 'في anniversaries، أولويتك:',
    options: [
      { value: 'A', label: 'A', text: 'رقص/قرب جسدي' },
      { value: 'B', label: 'B', text: 'تبادل وعود وكلمات' },
      { value: 'C', label: 'C', text: 'قضاء اليوم سويًا' },
      { value: 'D', label: 'D', text: 'شيء ملموس يُحفظ' },
      { value: 'E', label: 'E', text: 'تجهيز كل التفاصيل عنه/ا' }
    ]
  }
];

const LANGUAGE_MAP = {
  A: { name: 'اللمس', icon: '🤝' },
  B: { name: 'الكلمات', icon: '🗣️' },
  C: { name: 'الوقت', icon: '⏱️' },
  D: { name: 'الهدايا', icon: '🎁' },
  E: { name: 'الدعم/الخدمة', icon: '🛟' }
};

const LANGUAGE_KEYS_BY_NAME = Object.fromEntries(
  Object.entries(LANGUAGE_MAP).map(([key, value]) => [value.name, key])
);

const EXPLANATIONS = {
  'اللمس': 'قلبك يتغذّى على القرب الجسدي واللمسات الحانية. عندما يحترم شريكك حدودك ويمنحك عناقًا في الوقت المناسب، تشعر/ين بالأمان والدفء. أبلغ/ي شريكك بأن اللمسة عندك لغة ومعنى، وليست طلبًا متكررًا.',
  'الكلمات': 'الكلمة الصادقة تفتح باب روحك. تحب/ين الإطراء الواقعي والاعتراف بجهودك. شارك/ي شريكك العبارات التي تُسعدك، وشجّعه/ي على رسائل قصيرة يومية.',
  'الوقت': 'الوقت المشترك هو عملتك العاطفية. لقاء بلا مشتّتات يساوي لديك الكثير. ضعوا موعدًا أسبوعيًا ثابتًا، ولو ساعة، لتجديد الاتصال.',
  'الهدايا': 'تهديك الأشياء قصصًا، لا قيمًا مادية. الهدية الصغيرة بالنسبة لك تذكير بالاهتمام. أنشئ/ي قائمة “أشياء أحبها” ليسهُل على شريكك الاختيار.',
  'الدعم/الخدمة': 'الحب عندك أفعال ملموسة. مشاركة الأعباء تمنحك طمأنينة. قسّموا المهام بعدل، واطلب/ي المساندة بوضوح دون افتراض.'
};

const STORAGE_KEY = 'hidden-love-language-quiz-state-v1';

const app = document.getElementById('app');

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return null;
    return JSON.parse(saved);
  } catch (error) {
    console.warn('تعذّر تحميل الحالة المحفوظة', error);
    return null;
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn('تعذّر حفظ الحالة', error);
  }
}

function clearState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.warn('تعذّر حذف الحالة', error);
  }
}

function createElement(tag, options = {}) {
  const el = document.createElement(tag);
  if (options.className) el.className = options.className;
  if (options.text) el.textContent = options.text;
  if (options.html) el.innerHTML = options.html;
  if (options.attrs) {
    Object.entries(options.attrs).forEach(([key, value]) => {
      el.setAttribute(key, value);
    });
  }
  if (options.children) {
    options.children.forEach((child) => {
      if (child) el.append(child);
    });
  }
  return el;
}

function renderStart(state) {
  app.innerHTML = '';

  const card = createElement('section', { className: 'card' });

  const title = createElement('h1', { text: 'لغة حبّك الخفية' });
  const intro = createElement('p', {
    className: 'start-intro',
    text: 'اكتشف لغة الحب الأساسية والثانوية لديك من خلال 12 سؤالًا دقيقًا.'
  });

  const legendIntro = createElement('p', {
    className: 'legend-intro',
    text: 'لغات الحب الخمس الأساسية:'
  });

  const legendList = createElement('ul', { className: 'language-legend' });
  Object.values(LANGUAGE_MAP).forEach((language) => {
    const item = createElement('li');
    item.append(
      createElement('span', { className: 'legend-icon', text: language.icon }),
      createElement('span', { className: 'legend-name', text: language.name })
    );
    legendList.append(item);
  });

  card.append(title, intro, legendIntro, legendList);

  let resumeBanner = null;
  if (state && !state.completed && state.answers?.some((answer) => answer)) {
    resumeBanner = createElement('div', { className: 'resume-banner' });
    resumeBanner.append(
      createElement('strong', { text: 'متابعة من حيث توقفت؟' }),
      createElement('p', {
        text: `وصلت إلى السؤال ${state.currentQuestion + 1} من أصل ${QUESTIONS.length}.`
      })
    );

    const resumeActions = createElement('div', { className: 'resume-actions' });
    const resumeBtn = createElement('button', {
      className: 'primary',
      text: 'تابع الاختبار'
    });
    resumeBtn.addEventListener('click', () => renderQuestion(state.currentQuestion, state));

    const restartBtn = createElement('button', {
      className: 'secondary',
      text: 'ابدأ من جديد'
    });
    restartBtn.addEventListener('click', () => {
      clearState();
      renderStart(null);
    });

    resumeActions.append(resumeBtn, restartBtn);
    resumeBanner.append(resumeActions);
    card.append(resumeBanner);
  }

  const form = createElement('form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const profile = {
      name: formData.get('firstName')?.trim() || '',
      gender: formData.get('gender') || '',
      age: formData.get('age')?.trim() || ''
    };

    const initialState = {
      profile,
      answers: Array(QUESTIONS.length).fill(null),
      currentQuestion: 0,
      completed: false
    };
    saveState(initialState);
    renderQuestion(0, initialState);
  });

  const fields = [
    {
      label: 'الاسم الأول (اختياري)',
      name: 'firstName',
      type: 'text',
      placeholder: 'أدخل اسمك هنا'
    },
    {
      label: 'الجنس (اختياري)',
      name: 'gender',
      type: 'select',
      options: [
        { value: '', label: 'اختر' },
        { value: 'أنثى', label: 'أنثى' },
        { value: 'ذكر', label: 'ذكر' },
        { value: 'أفضل عدم الإفصاح', label: 'أفضل عدم الإفصاح' }
      ]
    },
    {
      label: 'العمر (اختياري)',
      name: 'age',
      type: 'number',
      placeholder: 'أدخل عمرك'
    }
  ];

  fields.forEach((field) => {
    const wrapper = createElement('div', { className: 'form-group' });
    const label = createElement('label', { text: field.label, attrs: { for: field.name } });
    let input;
    if (field.type === 'select') {
      input = createElement('select', { attrs: { name: field.name, id: field.name } });
      field.options.forEach((opt) => {
        const option = createElement('option', { text: opt.label, attrs: { value: opt.value } });
        input.append(option);
      });
    } else {
      input = createElement('input', {
        attrs: {
          type: field.type,
          name: field.name,
          id: field.name,
          placeholder: field.placeholder || ''
        }
      });
    }
    wrapper.append(label, input);
    form.append(wrapper);
  });

  const actions = createElement('div', { className: 'actions' });
  const startButton = createElement('button', {
    className: 'primary',
    text: 'ابدأ الاختبار',
    attrs: { type: 'submit' }
  });
  actions.append(startButton);

  form.append(actions);
  card.append(form);
  app.append(card);
}

function renderQuestion(index, state) {
  app.innerHTML = '';
  state.currentQuestion = index;
  saveState(state);

  const questionData = QUESTIONS[index];

  const card = createElement('section', { className: 'card', attrs: { role: 'group', 'aria-labelledby': 'question-text' } });

  const progressContainer = createElement('div', { className: 'progress-container' });
  const progressLabel = createElement('div', {
    className: 'progress-label',
    text: `السؤال ${index + 1} من ${QUESTIONS.length}`
  });
  const progressBar = createElement('div', { className: 'progress-bar' });
  const progressFill = createElement('span');
  const progressPercent = Math.round(((index + 1) / QUESTIONS.length) * 100);
  progressBar.setAttribute('role', 'progressbar');
  progressBar.setAttribute('aria-valuemin', '0');
  progressBar.setAttribute('aria-valuemax', '100');
  progressBar.setAttribute('aria-valuenow', String(progressPercent));
  progressFill.style.width = `${progressPercent}%`;
  progressBar.append(progressFill);
  progressContainer.append(progressLabel, progressBar);

  const questionEl = createElement('div', {
    className: 'question',
    text: questionData.text,
    attrs: { id: 'question-text' }
  });

  const optionsEl = createElement('div', { className: 'options', attrs: { role: 'radiogroup', 'aria-labelledby': 'question-text' } });

  questionData.options.forEach((option) => {
    const optionEl = createElement('button', {
      className: `option${state.answers[index] === option.value ? ' selected' : ''}`,
      attrs: {
        type: 'button',
        'data-value': option.value,
        role: 'radio',
        'aria-checked': state.answers[index] === option.value ? 'true' : 'false',
        'aria-label': `${option.label} — ${option.text}`
      }
    });
    const label = createElement('span', { className: 'label', text: option.label });
    const text = createElement('span', { className: 'text', text: option.text });
    optionEl.append(label, text, createElement('span', { text: LANGUAGE_MAP[option.value].icon }));

    optionEl.addEventListener('click', () => {
      state.answers[index] = option.value;
      saveState(state);
      optionsEl.querySelectorAll('.option').forEach((btn) => {
        btn.classList.remove('selected');
        btn.setAttribute('aria-checked', 'false');
      });
      optionEl.classList.add('selected');
      optionEl.setAttribute('aria-checked', 'true');
      optionEl.focus();
      nextButton.disabled = false;
    });

    optionsEl.append(optionEl);
  });

  const actions = createElement('div', { className: 'actions' });

  const prevButton = createElement('button', {
    className: 'secondary',
    text: 'السابق',
    attrs: { type: 'button' }
  });
  prevButton.disabled = index === 0;
  prevButton.addEventListener('click', () => {
    const prevIndex = Math.max(0, index - 1);
    renderQuestion(prevIndex, state);
  });

  const nextButton = createElement('button', {
    className: 'primary',
    text: index === QUESTIONS.length - 1 ? 'عرض النتيجة' : 'التالي',
    attrs: { type: 'button' }
  });
  nextButton.disabled = !state.answers[index];
  nextButton.addEventListener('click', () => {
    if (!state.answers[index]) return;
    if (index === QUESTIONS.length - 1) {
      renderResult(state);
    } else {
      renderQuestion(index + 1, state);
    }
  });

  actions.append(prevButton, nextButton);

  card.append(progressContainer, questionEl, optionsEl, actions);
  app.append(card);
}

function calculateScores(answers) {
  const scores = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  answers.forEach((answer) => {
    if (scores[answer] !== undefined) {
      scores[answer] += 1;
    }
  });
  return scores;
}

function formatName(name) {
  if (!name) return 'صديقي/صديقتي';
  return name;
}

function getResultData(state) {
  const scores = calculateScores(state.answers);
  const entries = Object.entries(scores).map(([key, value]) => ({
    key,
    value,
    name: LANGUAGE_MAP[key].name,
    icon: LANGUAGE_MAP[key].icon
  }));

  const sorted = entries.sort((a, b) => b.value - a.value);
  const topScore = sorted[0].value;
  const topLanguages = sorted.filter((item) => item.value === topScore);

  const primaryLanguagesList = topLanguages.map((lang) => lang.name);
  let primaryLanguage;
  if (primaryLanguagesList.length > 1) {
    primaryLanguage = primaryLanguagesList.join(' و ');
  } else {
    primaryLanguage = sorted[0].name;
  }

  let secondaryLanguage = null;
  if (topLanguages.length === 1 && sorted[1]) {
    secondaryLanguage = sorted[1].name;
  }

  const percentages = entries.map((entry) => ({
    key: entry.key,
    name: entry.name,
    icon: entry.icon,
    value: entry.value,
    percentage: Math.round((entry.value / QUESTIONS.length) * 100)
  }));

  const displayOrder = [...percentages].sort((a, b) => b.value - a.value);

  return {
    primaryLanguage,
    primaryLanguagesList,
    secondaryLanguage,
    scores,
    displayOrder,
    percentages: percentages.reduce((acc, item) => {
      acc[item.key] = item.percentage;
      return acc;
    }, {})
  };
}

function renderResult(state) {
  const resultData = getResultData(state);
  state.completed = true;
  saveState({ ...state, completed: true, result: resultData, completedAt: new Date().toISOString() });

  const card = createElement('section', { className: 'card' });
  const name = formatName(state.profile?.name);
  const pluralPrimary = resultData.primaryLanguagesList.length > 1;
  const primaryTitle = pluralPrimary
    ? `نتيجتك يا ${name}: لغتا حبّك الأساسيتان هما ${resultData.primaryLanguage}`
    : `نتيجتك يا ${name}: لغة حبّك الأساسية هي ${resultData.primaryLanguage}`;

  const header = createElement('div', { className: 'result-header' });
  header.append(createElement('h2', { text: primaryTitle }));

  const subtitle = createElement('p', {
    text: 'إليك توزيع لغات الحب لديك. يمكنك مشاركة النتيجة أو بدء خطة توازن العلاقة.'
  });
  header.append(subtitle);

  const bars = createElement('div', { className: 'result-bars' });
  resultData.displayOrder.forEach((item) => {
    const bar = createElement('div', { className: 'result-bar' });
    bar.append(
      createElement('span', { text: `${item.icon} ${item.name}: ${item.percentage}%` })
    );
    const track = createElement('div', { className: 'bar-track' });
    const fill = createElement('div', { className: 'bar-fill' });
    fill.style.width = `${item.percentage}%`;
    track.append(fill);
    bar.append(track);
    bars.append(bar);
  });

  const explanation = createElement('div', { className: 'result-text' });
  resultData.primaryLanguagesList.forEach((languageName) => {
    const paragraph = createElement('p', { text: EXPLANATIONS[languageName] || '' });
    explanation.append(paragraph);
  });

  const secondaryDifference = getSecondaryDifference(resultData);
  if (secondaryDifference && resultData.secondaryLanguage) {
    explanation.append(
      createElement('p', {
        text: `كما تظهر لديك ملامح واضحة من ${resultData.secondaryLanguage} — امزج/ي بين اللغتين في حياتك اليومية.`
      })
    );
  }

  const shareSection = renderShareSection(resultData);

  card.append(header, bars, explanation, shareSection);

  app.innerHTML = '';
  app.append(card);

  injectResultJson(state, resultData);
}

function getSecondaryDifference(resultData) {
  if (!resultData.secondaryLanguage) return null;
  if (resultData.primaryLanguagesList.length !== 1) return null;

  const primaryKey = Object.entries(LANGUAGE_MAP).find(([, value]) => value.name === resultData.primaryLanguagesList[0])?.[0];
  const secondaryKey = Object.entries(LANGUAGE_MAP).find(([, value]) => value.name === resultData.secondaryLanguage)?.[0];

  if (!primaryKey || !secondaryKey) return null;

  const primaryScore = resultData.scores[primaryKey];
  const secondaryScore = resultData.scores[secondaryKey];
  return primaryScore - secondaryScore < 3;
}

function renderShareSection(resultData) {
  const section = createElement('div', { className: 'share-section' });
  const shareText = buildShareText(resultData);

  const shareButton = createElement('button', {
    className: 'primary',
    text: 'شارك نتيجتك',
    attrs: { type: 'button' }
  });

  shareButton.addEventListener('click', async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'لغة حبّي الخفية',
          text: shareText
        });
      } catch (error) {
        if (error?.name !== 'AbortError') {
          alert('تعذّر مشاركة النتيجة. حاول/ي مرة أخرى.');
        }
      }
    } else {
      copyToClipboard(shareText);
      alert('تم نسخ النص. الصقه في التطبيق الذي تريده!');
    }
  });

  const shareButtons = createElement('div', { className: 'share-buttons' });
  const encoded = encodeURIComponent(shareText);

  const whatsapp = createElement('a', {
    text: 'واتساب',
    attrs: {
      href: `https://wa.me/?text=${encoded}`,
      target: '_blank',
      rel: 'noopener noreferrer'
    }
  });

  const instagram = createElement('a', {
    text: 'إنستغرام',
    attrs: {
      href: `https://www.instagram.com/direct/new/?text=${encoded}`,
      target: '_blank',
      rel: 'noopener noreferrer'
    }
  });

  const copyLink = createElement('button', {
    text: 'نسخ الرابط',
    attrs: { type: 'button' }
  });
  copyLink.addEventListener('click', () => {
    copyToClipboard(shareText);
    alert('تم النسخ!');
  });

  shareButtons.append(whatsapp, instagram, copyLink);

  const ctaSecondary = createElement('a', {
    className: 'cta-secondary',
    text: 'ابدأ خطة توازن العلاقة',
    attrs: {
      href: '#',
      role: 'button'
    }
  });

  const restartButton = createElement('button', {
    className: 'secondary',
    text: 'أعد الاختبار',
    attrs: { type: 'button' }
  });
  restartButton.addEventListener('click', () => {
    clearState();
    renderStart(null);
  });

  section.append(shareButton, shareButtons, ctaSecondary, restartButton);
  return section;
}

function buildShareText(resultData) {
  if (resultData.primaryLanguagesList.length > 1) {
    const pairs = resultData.primaryLanguagesList
      .map((languageName) => {
        const key = LANGUAGE_KEYS_BY_NAME[languageName];
        const percent = key !== undefined ? resultData.percentages[key] : null;
        return percent !== null && percent !== undefined
          ? `${languageName} (${percent}%)`
          : languageName;
      })
      .join(' و ');
    return `لغتاي في الحب هما ${pairs}. وأنت/ي؟ اختبر لغتك الآن!`;
  }

  const primaryName = resultData.primaryLanguagesList[0];
  const key = LANGUAGE_KEYS_BY_NAME[primaryName];
  const percent = key !== undefined ? resultData.percentages[key] : null;
  const percentText = percent !== null && percent !== undefined ? ` (${percent}%)` : '';
  return `لغتي في الحب هي ${resultData.primaryLanguage}${percentText}. وأنت/ي؟ اختبر لغتك الآن!`;
}

function copyToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  try {
    document.execCommand('copy');
  } catch (error) {
    console.warn('لم يتم النسخ تلقائيًا، انسخ/ي يدويًا.', error);
  }
  document.body.removeChild(textarea);
}

function injectResultJson(state, resultData) {
  const existing = document.getElementById('result-json');
  if (existing) {
    existing.remove();
  }

  const payload = {
    timestamp: new Date().toISOString(),
    profile: state.profile,
    primary_language: resultData.primaryLanguage,
    secondary_language: resultData.secondaryLanguage,
    scores: Object.fromEntries(
      Object.entries(resultData.scores).map(([key, value]) => [LANGUAGE_MAP[key].name, value])
    ),
    percentages: Object.fromEntries(
      Object.entries(resultData.percentages).map(([key, value]) => [LANGUAGE_MAP[key].name, value])
    )
  };

  const script = document.createElement('script');
  script.type = 'application/json';
  script.id = 'result-json';
  script.textContent = JSON.stringify(payload);
  script.setAttribute('aria-hidden', 'true');
  script.style.display = 'none';
  document.body.appendChild(script);
}

function init() {
  const state = loadState();
  if (state?.completed) {
    renderResult(state);
    return;
  }
  renderStart(state);
}

window.addEventListener('DOMContentLoaded', init);
