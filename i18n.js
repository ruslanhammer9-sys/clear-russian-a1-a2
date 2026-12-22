window.CR_LANG_PACKS = window.CR_LANG_PACKS || {};
let currentLang = localStorage.getItem('cr_lang') || 'en';

// Save pristine English originals on first load
const EN_ORIGINALS = {
  lessonsA1: JSON.parse(JSON.stringify(LESSONS_A1)),
  lessonsA2: JSON.parse(JSON.stringify(LESSONS_A2)),
  vocab: JSON.parse(JSON.stringify(VOCAB_BANK)),
  builders: JSON.parse(JSON.stringify(SENTENCE_BUILDERS)),
  dialogues: JSON.parse(JSON.stringify(CLOZE_DIALOGUES)),
  placement: JSON.parse(JSON.stringify(PLACEMENT_TEST))
};

function restoreEnglishData() {
  LESSONS_A1.splice(0, LESSONS_A1.length, ...JSON.parse(JSON.stringify(EN_ORIGINALS.lessonsA1)));
  LESSONS_A2.splice(0, LESSONS_A2.length, ...JSON.parse(JSON.stringify(EN_ORIGINALS.lessonsA2)));
  ALL_LESSONS.splice(0, ALL_LESSONS.length, ...LESSONS_A1, ...LESSONS_A2);
  VOCAB_BANK.splice(0, VOCAB_BANK.length, ...JSON.parse(JSON.stringify(EN_ORIGINALS.vocab)));
  SENTENCE_BUILDERS.splice(0, SENTENCE_BUILDERS.length, ...JSON.parse(JSON.stringify(EN_ORIGINALS.builders)));
  CLOZE_DIALOGUES.splice(0, CLOZE_DIALOGUES.length, ...JSON.parse(JSON.stringify(EN_ORIGINALS.dialogues)));
  PLACEMENT_TEST.splice(0, PLACEMENT_TEST.length, ...JSON.parse(JSON.stringify(EN_ORIGINALS.placement)));
}

function applyLanguagePack(lang) {
  restoreEnglishData();
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';

  const pack = window.CR_LANG_PACKS[lang];
  if (!pack || lang === 'en') {
    applyStaticUI(null);
    refreshActiveViews();
    return;
  }

  // Merge translated lessons (preserving images & quizzes structure)
  if (pack.lessons) {
    ALL_LESSONS.forEach(lesson => {
      const tr = pack.lessons[lesson.id];
      if (tr) {
        if (tr.module) lesson.module = tr.module;
        if (tr.title) lesson.title = tr.title;
        if (tr.summary) lesson.summary = tr.summary;
        if (tr.content) lesson.content = tr.content;
        if (tr.quiz && Array.isArray(tr.quiz)) {
          lesson.quiz.forEach((qItem, idx) => {
            if (tr.quiz[idx]) {
              if (tr.quiz[idx].q) qItem.q = tr.quiz[idx].q;
              if (tr.quiz[idx].options) qItem.options = tr.quiz[idx].options;
              if (tr.quiz[idx].explain) qItem.explain = tr.quiz[idx].explain;
            }
          });
        }
      }
    });
  }

  // Merge translated vocabulary
  if (pack.vocab) {
    VOCAB_BANK.forEach(item => {
      if (pack.vocab[item.id]) {
        if (pack.vocab[item.id].topic) item.topic = pack.vocab[item.id].topic;
        if (pack.vocab[item.id].tr_meaning) item.en = pack.vocab[item.id].tr_meaning;
      }
    });
  }

  // Merge translated sentence builders
  if (pack.builders && Array.isArray(pack.builders)) {
    SENTENCE_BUILDERS.forEach((b, idx) => {
      if (pack.builders[idx]) {
        if (pack.builders[idx].meaning) b.en = pack.builders[idx].meaning;
        if (pack.builders[idx].hint) b.hint = pack.builders[idx].hint;
      }
    });
  }

  // Merge translated dialogues
  if (pack.dialogues && Array.isArray(pack.dialogues)) {
    CLOZE_DIALOGUES.forEach((d, dIdx) => {
      if (pack.dialogues[dIdx]) {
        if (pack.dialogues[dIdx].title) d.title = pack.dialogues[dIdx].title;
        if (pack.dialogues[dIdx].lines) {
          d.lines.forEach((line, lIdx) => {
            if (pack.dialogues[dIdx].lines[lIdx]) {
              line.en = pack.dialogues[dIdx].lines[lIdx];
            }
          });
        }
      }
    });
  }

  // Merge translated placement test
  if (pack.placement && Array.isArray(pack.placement)) {
    PLACEMENT_TEST.forEach((p, idx) => {
      if (pack.placement[idx]) {
        if (pack.placement[idx].q) p.q = pack.placement[idx].q;
        if (pack.placement[idx].options) p.options = pack.placement[idx].options;
      }
    });
  }

  applyStaticUI(pack.ui || null);
  refreshActiveViews();
}

function applyStaticUI(ui) {
  const defaults = {
    brandSub: "Free • Ad-Free • Structured Method",
    navCourse: "Course (36)",
    navTrainers: "Trainers",
    navVocab: "Vocabulary",
    navLevel: "Level Check",
    navTutor: "1-on-1 Tutor",
    heroBadge: "100% Free • No Ads • Offline Ready",
    heroTitle: "Master Russian Step by Step (Levels A1–A2)",
    heroDesc: "A calm, structured course designed by a native Russian linguist and educator. Clear grammar tables, stress marks, visual lessons, and interactive practice.",
    btnStart: "Start Lesson 1",
    btnCheckLevel: "Check Your Level",
    progressLabel: "Your Course Progress",
    subSrs: "Smart Flashcards (SRS)",
    subBuilder: "Sentence Builder",
    subDialogue: "Interactive Dialogues",
    srsTitle: "Spaced Repetition Flashcards",
    srsDesc: "Click the card to reveal the translation, then rate how well you knew it.",
    builderTitle: "Russian Sentence Builder",
    builderDesc: "Assemble the Russian sentence by clicking the word tiles in the correct order (no Cyrillic keyboard needed).",
    tutorBadge: "All Levels: A1 Beginner to C2 Mastery",
    tutorTitle: "About Your Tutor: Ruslan",
    tutorSub: "Certified Linguist, Translator, Educator & Published Author",
    tutorP1: "Hello! I am a native Russian speaker holding university degrees in <strong>Linguistics, Translation, and Pedagogy</strong>. As an experienced language educator and the author of published books and academic monographs, I created the <strong>Clear Russian</strong> series to make learning Russian calm, transparent, and genuinely accessible.",
    tutorP2: "While these free apps guide you through structured theory, reading, and vocabulary, nothing replaces live conversation and personalized feedback. I offer <strong>individual 1-on-1 Russian lessons</strong> tailored to your pace, goals, and psychological comfort — whether you are taking your very first steps at <strong>A1</strong> or polishing subtle stylistic nuances at <strong>C1–C2</strong>.",
    cred1: "Degrees in Linguistics, Translation & Pedagogy",
    cred2: "Published Author of Books & Monographs",
    cred3: "1-on-1 Lessons for All Levels (A1 to C2)",
    cred4: "Calm, Personalized & Goal-Oriented Method",
    bookTitle: "Book a Lesson or Ask a Question",
    bookDesc: "Reach out directly via WhatsApp or Email. Working time zone: <strong>Moscow Time (UTC+3)</strong> — flexible scheduling for students across Europe, America, Asia, Africa, Australia and Oceania.",
    btnWa: "Chat on WhatsApp",
    btnEmail: "Send an Email"
  };

  const t = Object.assign({}, defaults, ui || {});
  const setText = (sel, val) => { const el = document.querySelector(sel); if (el) el.textContent = val; };
  const setHTML = (sel, val) => { const el = document.querySelector(sel); if (el) el.innerHTML = val; };

  setText('.brand-sub', t.brandSub);
  const navBtns = document.querySelectorAll('.nav-tabs .nav-btn');
  if (navBtns.length >= 5) {
    navBtns[0].textContent = t.navCourse;
    navBtns[1].textContent = t.navTrainers;
    navBtns[2].textContent = t.navVocab;
    navBtns[3].textContent = t.navLevel;
    navBtns[4].textContent = t.navTutor;
  }
  setText('.hero-content .badge', t.heroBadge);
  setText('.hero-content h1', t.heroTitle);
  setText('.hero-content p', t.heroDesc);
  setText('.hero-actions .primary-btn', t.btnStart);
  setText('.hero-actions .secondary-btn', t.btnCheckLevel);
  setText('.progress-label span:first-child', t.progressLabel);

  const subTabs = document.querySelectorAll('.sub-tabs .sub-tab');
  if (subTabs.length >= 3) {
    subTabs[0].textContent = t.subSrs;
    subTabs[1].textContent = t.subBuilder;
    subTabs[2].textContent = t.subDialogue;
  }
  setText('#tr-srs h2', t.srsTitle);
  setText('#tr-srs p', t.srsDesc);
  setText('#tr-builder h2', t.builderTitle);
  setText('#tr-builder p', t.builderDesc);

  setText('#sec-tutor .badge', t.tutorBadge);
  setText('#sec-tutor h2', t.tutorTitle);
  setText('#sec-tutor .tutor-header div div', t.tutorSub);
  const tutorPs = document.querySelectorAll('#sec-tutor .tutor-card > p');
  if (tutorPs.length >= 3) {
    tutorPs[0].innerHTML = t.tutorP1;
    tutorPs[1].innerHTML = t.tutorP2;
    tutorPs[2].innerHTML = t.bookDesc;
  }
  const creds = document.querySelectorAll('#sec-tutor .credentials-list li');
  if (creds.length >= 4) {
    creds[0].textContent = t.cred1;
    creds[1].textContent = t.cred2;
    creds[2].textContent = t.cred3;
    creds[3].textContent = t.cred4;
  }
  setText('#sec-tutor h3', t.bookTitle);
  setText('#sec-tutor .btn-wa', t.btnWa);
  setText('#sec-tutor .btn-email', t.btnEmail);
}

function refreshActiveViews() {
  if (typeof renderCurriculum === 'function') renderCurriculum();
  if (typeof updateProgress === 'function') updateProgress();
  if (typeof renderVocab === 'function' && document.getElementById('sec-vocab')?.classList.contains('active')) renderVocab();
  if (typeof renderPlacement === 'function' && document.getElementById('sec-levelcheck')?.classList.contains('active')) renderPlacement();
  if (document.getElementById('sec-trainers')?.classList.contains('active')) {
    if (typeof initSRS === 'function') initSRS();
    if (typeof initBuilder === 'function') initBuilder();
    if (typeof initDialogues === 'function') initDialogues();
  }
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('cr_lang', lang);
  if (lang === 'en' || window.CR_LANG_PACKS[lang]) {
    applyLanguagePack(lang);
    return;
  }
  const script = document.createElement('script');
  script.src = `lang-${lang}.js`;
  script.onload = () => applyLanguagePack(lang);
  script.onerror = () => applyLanguagePack('en');
  document.body.appendChild(script);
}

window.addEventListener('DOMContentLoaded', () => {
  const sel = document.getElementById('lang-switcher');
  if (sel) sel.value = currentLang;
  if (currentLang !== 'en') {
    setLanguage(currentLang);
  }
});
