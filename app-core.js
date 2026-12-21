/* ============================================================
   app-core.js — состояние, утилиты, навигация, контрольные
   ============================================================ */

const THEME_KEY = "han_theme";
const LANG_KEY = "han_lang";

function getSavedTheme() {
  try { return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light"; }
  catch { return "light"; }
}
function getSavedLang() {
  try { return localStorage.getItem(LANG_KEY) === "en" ? "en" : "ru"; }
  catch { return "ru"; }
}
function getLang() { return getSavedLang(); }
function L(ru, en) { return getLang() === "en" ? en : ru; }

function updateThemeButtonText() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  btn.textContent = isDark ? L("☀️ Светлая", "☀️ Light") : L("🌙 Тёмная", "🌙 Dark");
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  updateThemeButtonText();
}

function applyLang() {
  const lang = getLang();
  document.documentElement.setAttribute("lang", lang === "en" ? "en" : "ru");
  const langBtn = document.getElementById("langToggle");
  if (langBtn) langBtn.textContent = lang === "en" ? "RU" : "EN";
  const sub = document.getElementById("brandSub");
  if (sub) sub.textContent = lang === "en" ? "/ step by step" : "/ шаг за шагом";
  const footer = document.getElementById("courseFooter");
  if (footer) {
    footer.textContent = lang === "en"
      ? "Study helper based on Volume 1 · Dialogues from “New Practical Chinese Reader” (3rd ed., Beijing Language and Culture University Press)."
      : "Учебный помощник по структуре тома 1 · Диалоги из «新实用汉语课本» (3-е изд., Beijing Language and Culture University Press).";
  }
  updateThemeButtonText();
}

function toggleLang() {
  const next = getLang() === "en" ? "ru" : "en";
  try { localStorage.setItem(LANG_KEY, next); } catch {}
  applyLang();
  if (typeof render === "function") render();
}

function toggleTheme() {
  const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  const next = cur === "dark" ? "light" : "dark";
  try { localStorage.setItem(THEME_KEY, next); } catch {}
  applyTheme(next);
  if (typeof render === "function") render();
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function escapeAttr(s){return String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");}

function getLessonCn(idx) {
  const n = idx + 1;
  const hzNum = CN_NUM_HZ[n] || String(n);
  const pyNum = CN_NUM_PY[n] || String(n);
  return { hanzi: `第${hzNum}课`, pinyin: `dì ${pyNum} kè` };
}

function speak(text) {
  if ("speechSynthesis" in window) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "zh-CN";
    speechSynthesis.speak(u);
  } else alert(L("Озвучка не поддерживается этим браузером.", "Speech synthesis is not supported by this browser."));
}

function passThreshold(total) {
  return Math.ceil(total * 0.7);
}

function freshQuizState() {
  return {
    idx: 0,
    correct: 0,
    total: 0,
    completed: false,
    passed: false,
    answered: false,
    selected: null,
    shuffle: null,
    questions: null,
    lang: null,
    buildTiles: null,
    buildSelected: [],
    buildQuestionIdx: -1
  };
}

/* ---------- Слова для «Слова дня» ---------- */
const allWords = [];
lessons.forEach(l => {
  (data[l.kind].words || []).forEach(w => allWords.push({ hanzi:w[0], pinyin:w[1], meaning:w[2] }));
});

let dailyWordCache = null;
function getDailyWordPool() {
  if (getLang() === "en") {
    const en = [];
    lessons.forEach(l => {
      const tr = EN_LESSONS[l.kind];
      if (tr && tr.words) {
        (data[l.kind].words || []).forEach(w => {
          if (tr.words[w[0]]) en.push({ hanzi:w[0], pinyin:w[1], meaning:tr.words[w[0]] });
        });
      }
    });
    if (en.length) return en;
  }
  return allWords;
}
function getDailyWord() {
  const pool = getDailyWordPool();
  if (!pool.length) return { hanzi:"你好", pinyin:"nǐ hǎo", meaning:L("привет","hello") };
  if (dailyWordCache && pool.some(w => w.hanzi === dailyWordCache.hanzi)) return dailyWordCache;
  let idx = Math.floor(Math.random() * pool.length);
  try {
    const last = parseInt(localStorage.getItem("han_last_word_idx"), 10);
    if (pool.length > 1 && idx === last) idx = (idx + 1) % pool.length;
    localStorage.setItem("han_last_word_idx", String(idx));
  } catch {}
  dailyWordCache = pool[idx];
  return dailyWordCache;
}

function getWordMeaningByHanzi(hanzi, fallback) {
  if (getLang() === "en") {
    for (const kind in EN_LESSONS) {
      const tr = EN_LESSONS[kind];
      if (tr && tr.words && Object.prototype.hasOwnProperty.call(tr.words, hanzi)) {
        return tr.words[hanzi];
      }
    }
  }
  return fallback;
}

function getWordMeaningForKind(kind, w, lang = getLang()) {
  const tr = EN_LESSONS[kind];
  if (lang === "en" && tr && tr.words && Object.prototype.hasOwnProperty.call(tr.words, w[0])) {
    return tr.words[w[0]];
  }
  return w[2];
}

function hasEnglishLesson(kind) {
  return !!(EN_LESSONS[kind] && Array.isArray(EN_LESSONS[kind].quiz));
}

function getLessonTitle(idx) {
  const l = lessons[idx];
  const tr = getLang() === "en" ? EN_LESSONS[l.kind] : null;
  return tr && tr.title ? tr.title : l.title;
}
function getLessonDesc(idx) {
  const l = lessons[idx];
  const tr = getLang() === "en" ? EN_LESSONS[l.kind] : null;
  return tr && tr.desc ? tr.desc : l.desc;
}

function getCheckpointName(lessonIndices) {
  const [a, b] = lessonIndices;
  return getLang() === "en" ? `Checkpoint ${a + 1}–${b + 1}` : `Контрольная ${a + 1}–${b + 1}`;
}
function getCheckpointDesc(lessonIndices) {
  const [a, b] = lessonIndices;
  return getLang() === "en"
    ? `Checkpoint on lessons ${a + 1} and ${b + 1} (25 questions, 70% pass).`
    : `Контрольная по материалам уроков ${a + 1} и ${b + 1} (25 вопросов, порог 70%).`;
}
function isCheckpointTranslated(lessonIndices) {
  return lessonIndices.every(i => hasEnglishLesson(lessons[i].kind));
}

/* ---------- Структура курса (урок / контрольная) ---------- */
const courseItems = [];
lessons.forEach((l, i) => {
  courseItems.push({ type:"lesson", idx:i, kind:l.kind, name:l.name, title:l.title, desc:l.desc });
  if (i % 2 === 1) {
    const cpNum = (i + 1) / 2;
    courseItems.push({
      type:"checkpoint",
      cpNum,
      lessonIndices:[i - 1, i],
      name:`Контрольная ${i}–${i + 1}`,
      title:`Проверка уроков ${i}–${i + 1}`,
      desc:`Контрольная по материалам уроков ${i} и ${i + 1} (25 вопросов, порог 70%).`
    });
  }
});
const totalCheckpoints = courseItems.filter(it => it.type === "checkpoint").length;

/* ---------- Вкладки главной ---------- */
const HOME_TAB_IDS = ["course","numbers","writing","pinyin","phrases","grammar","dictionary"];
function isTabLocked() { return false; }
function getTabs() {
  const labels = {
    course: L("Курс","Course"),
    numbers: L("Цифры","Numbers"),
    writing: L("Прописи","Writing"),
    pinyin: L("Пиньинь","Pinyin"),
    phrases: L("Фразы","Phrases"),
    grammar: L("Грамматика","Grammar"),
    dictionary: L("Словарь","Dictionary")
  };
  return HOME_TAB_IDS.map(id => ({ id, label: labels[id], locked: false }));
}

/* ---------- Состояние / localStorage ---------- */
const STORAGE_KEY = "han_session_v1";
const defaultState = () => ({
  contentVersion: CONTENT_VERSION,
  doneLessons: [],
  doneCheckpoints: [],
  lastScore: "—",
  view: "home",
  homeTab: "course",
  current: 0,
  stage: "dialog",
  lessonProgress: {},
  checkpointProgress: {}
});

const VALID_STAGES = ["dialog","vocab","quiz"];
function normalizeStage(s) {
  if (s === "copy") return "dialog";
  if (VALID_STAGES.includes(s)) return s;
  return "dialog";
}

let state = (() => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    let s = defaultState();
    if (parsed) {
      if (Array.isArray(parsed.done) && !Array.isArray(parsed.doneLessons)) {
        s.doneLessons = parsed.done.filter(i => Number.isInteger(i) && i >= 0 && i < lessons.length);
        const oldCur = typeof parsed.current === "number" ? parsed.current : 0;
        const newIdx = courseItems.findIndex(it => it.type === "lesson" && it.idx === oldCur);
        s.current = newIdx >= 0 ? newIdx : 0;
        s.stage = normalizeStage(parsed.stage);
        s.lastScore = parsed.lastScore || "—";
        s.lessonProgress = parsed.lessonProgress || {};
      } else {
        s = { ...s, ...parsed };
        if (!Array.isArray(s.doneLessons)) s.doneLessons = [];
        if (!Array.isArray(s.doneCheckpoints)) s.doneCheckpoints = [];
        s.doneLessons = s.doneLessons.filter(i => Number.isInteger(i) && i >= 0 && i < lessons.length);
        s.doneCheckpoints = s.doneCheckpoints.filter(i => Number.isInteger(i) && i >= 1 && i <= totalCheckpoints);
        if (!s.lessonProgress) s.lessonProgress = {};
        if (!s.checkpointProgress) s.checkpointProgress = {};
        if (typeof s.current !== "number" || s.current < 0 || s.current >= courseItems.length) s.current = 0;
        s.stage = normalizeStage(s.stage);
        if (!["home","item"].includes(s.view)) s.view = "home";
        if (!HOME_TAB_IDS.includes(s.homeTab)) s.homeTab = "course";
      }
    }
    if (!s.contentVersion || s.contentVersion < CONTENT_VERSION) {
      Object.keys(s.lessonProgress || {}).forEach(kind => {
        const lp = s.lessonProgress[kind];
        if (!lp) return;
        const idx = lessons.findIndex(l => l.kind === kind);
        const wasDone = s.doneLessons.includes(idx);
        lp.quiz = freshQuizState();
        lp.quizDone = wasDone;
        if (typeof lp.copyDone === "boolean") delete lp.copyDone;
      });
      s.checkpointProgress = {};
      s.stage = normalizeStage(s.stage);
      s.contentVersion = CONTENT_VERSION;
    }
    return s;
  } catch { return defaultState(); }
})();

function saveSession() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} }

function getLP(kind) {
  if (!state.lessonProgress[kind]) {
    state.lessonProgress[kind] = {
      dialogViewed: false,
      vocabViewed: false,
      quizDone: false,
      quiz: freshQuizState()
    };
  }
  const lp = state.lessonProgress[kind];
  if (typeof lp.copyDone === "boolean") delete lp.copyDone;
  if (!lp.quiz) lp.quiz = freshQuizState();
  if (!Array.isArray(lp.quiz.questions)) lp.quiz.questions = null;
  return lp;
}

function markStage(kind, stage) {
  const lp = getLP(kind);
  if (stage === "vocab") lp.vocabViewed = true;
  if (stage === "dialog") lp.dialogViewed = true;
  saveSession();
}

function isLessonComplete(kind) {
  const lp = state.lessonProgress[kind];
  return !!(lp && lp.dialogViewed && lp.vocabViewed && lp.quizDone);
}

function completeLessonIfReady(idx) {
  const kind = lessons[idx].kind;
  if (isLessonComplete(kind) && !state.doneLessons.includes(idx)) {
    state.doneLessons = [...state.doneLessons, idx];
    saveSession();
    return true;
  }
  return state.doneLessons.includes(idx);
}

/* ---------- Банк вопросов урока ---------- */
function buildLessonBank(lessonIndex, lang = getLang()) {
  const kind = lessons[lessonIndex].kind;
  const d = data[kind];
  const tr = EN_LESSONS[kind];
  const isEn = lang === "en";
  const translated = isEn && tr && Array.isArray(tr.quiz);
  const effLang = translated ? "en" : "ru";

  const sourceQuiz = translated ? tr.quiz : (d.quiz || []);
  const sourceExtra = translated ? (tr.extraBuild || []) : (d.extraBuild || []);

  const pool = [];
  const seen = new Set();
  const add = (q) => {
    if (!q || !q.prompt || seen.has(q.prompt)) return;
    pool.push(q);
    seen.add(q.prompt);
  };

  sourceQuiz.forEach(add);
  sourceExtra.forEach(add);

  const words = d.words || [];
  const meaningOf = (w) => getWordMeaningForKind(kind, w, effLang);

  words.forEach(w => {
    const hanzi = w[0], pinyin = w[1];
    const meaning = meaningOf(w);

    const promptMeaning = effLang === "en"
      ? `Meaning of the word: ${hanzi}`
      : `Значение слова: ${hanzi}`;
    if (!seen.has(promptMeaning)) {
      const distractors = shuffle(words.filter(x => x[0] !== hanzi && meaningOf(x) !== meaning)).slice(0, 2).map(meaningOf);
      if (distractors.length === 2) {
        const options = shuffle([meaning, ...distractors]);
        add({ type:"choice-hanzi", prompt:promptMeaning, options, answer:options.indexOf(meaning) });
      }
    }

    const promptChinese = effLang === "en"
      ? `How in Chinese: ${meaning}`
      : `Как по-китайски: ${meaning}`;
    if (!seen.has(promptChinese)) {
      const distractors = shuffle(words.filter(x => x[0] !== hanzi && meaningOf(x) !== meaning)).slice(0, 2).map(x => x[0]);
      if (distractors.length === 2) {
        const options = shuffle([hanzi, ...distractors]);
        add({ type:"choice-ru", prompt:promptChinese, options, answer:options.indexOf(hanzi) });
      }
    }
  });

  if (pool.length < 30) {
    words.forEach(w => {
      const hanzi = w[0], pinyin = w[1];
      const prompt = effLang === "en" ? `Pinyin: ${pinyin}` : `Пиньинь: ${pinyin}`;
      if (seen.has(prompt)) return;
      const distractors = shuffle(words.filter(x => x[0] !== hanzi && x[1] !== pinyin)).slice(0, 2).map(x => x[0]);
      if (distractors.length === 2) {
        const options = shuffle([hanzi, ...distractors]);
        add({ type:"choice-hanzi", prompt, options, answer:options.indexOf(hanzi) });
      }
    });
  }

  return pool;
}

function pickQuestions(quiz, count, opts = {}) {
  const writesLimit = opts.writes ?? Math.min(3, count);
  const buildsLimit = opts.builds ?? Math.min(5, count);
  const writes = shuffle(quiz.filter(q => q.type === "write")).slice(0, writesLimit);
  const builds = shuffle(quiz.filter(q => q.type === "build")).slice(0, buildsLimit);
  const used = new Set([...writes, ...builds]);
  let res = [...writes, ...builds];
  const rest = shuffle(quiz.filter(q => !used.has(q))).slice(0, count - res.length);
  return shuffle([...res, ...rest]).slice(0, count);
}

function buildCheckpointQuestions(lessonIndices, lang = getLang()) {
  const [a, b] = lessonIndices;
  const combined = [];
  const seen = new Set();
  [...buildLessonBank(a, lang), ...buildLessonBank(b, lang)].forEach(q => {
    if (!q || !q.prompt || seen.has(q.prompt)) return;
    combined.push(q);
    seen.add(q.prompt);
  });
  return pickQuestions(combined, 25, { writes:3, builds:6 });
}

function ensureLessonQuiz(idx, reset = false) {
  const kind = lessons[idx].kind;
  const lp = getLP(kind);
  const lang = getLang();
  let qs = lp.quiz;
  const needNew = reset || !Array.isArray(qs.questions) || qs.questions.length !== 15 || (qs.lang !== lang && !qs.completed);
  if (needNew) {
    const bank = buildLessonBank(idx, lang);
    const selected = pickQuestions(bank, 15, { writes:2, builds:4 });
    qs = { ...freshQuizState(), lang, questions: selected, total: selected.length };
    lp.quiz = qs;
    saveSession();
  }
  return qs;
}

function resetLessonQuiz(idx) {
  const lp = getLP(lessons[idx].kind);
  lp.quizDone = false;
  const lang = getLang();
  const selected = pickQuestions(buildLessonBank(idx, lang), 15, { writes:2, builds:4 });
  lp.quiz = { ...freshQuizState(), lang, questions: selected, total: selected.length };
  saveSession();
}

function getCPState(cpItem) {
  const key = cpItem.cpNum;
  const lang = getLang();
  const cur = state.checkpointProgress[key];
  if (!cur || !Array.isArray(cur.questions) || cur.questions.length !== 25 || (cur.lang !== lang && !cur.completed)) {
    const selected = buildCheckpointQuestions(cpItem.lessonIndices, lang);
    state.checkpointProgress[key] = { ...freshQuizState(), lang, questions: selected, total: selected.length };
    saveSession();
  }
  return state.checkpointProgress[key];
}

/* ---------- DOM-хелперы и уведомления ---------- */
const $ = id => document.getElementById(id);
let toastTimer = null;
function showToast(msg) {
  const el = $("toast");
  if (!el) return;
  el.textContent = msg;
  el.style.display = "block";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.style.display = "none"; }, 3200);
}

function bindSpeak(root) {
  if (!root) return;
  root.querySelectorAll("[data-say]").forEach(b => {
    b.onclick = (e) => { if (e) e.stopPropagation(); speak(b.dataset.say); };
  });
}

/* ---------- Навигация ---------- */
function goHome(toastMsg) {
  state.view = "home";
  saveSession();
  render();
  if (toastMsg) showToast(toastMsg);
}

function openItem(index, isReview = false) {
  const item = courseItems[index];
  state.current = index;
  state.view = "item";
  if (item.type === "lesson") {
    state.stage = "dialog";
    markStage(item.kind, "dialog");
  } else if (isReview) {
    delete state.checkpointProgress[item.cpNum];
  }
  saveSession();
  render();
}

function showReviewModal(index) {
  const item = courseItems[index];
  const isLesson = item.type === "lesson";
  const displayTitle = isLesson ? getLessonTitle(item.idx) : getCheckpointName(item.lessonIndices);
  const title = isLesson ? L("Вспомнить урок?", "Review lesson?") : L("Пройти контрольную заново?", "Retake checkpoint?");
  const desc = isLesson
    ? L(`Урок «${displayTitle}» уже пройден. Хотите открыть его для повторения?`, `Lesson “${displayTitle}” is already completed. Open it for review?`)
    : L(`Контрольная «${displayTitle}» уже пройдена. Хотите пройти её ещё раз?`, `Checkpoint “${displayTitle}” is already completed. Retake it?`);
  const confirmText = isLesson ? L("Повторить урок", "Review lesson") : L("Пройти заново", "Retake");
  $("modalRoot").innerHTML = `
    <div class="modal-overlay" id="modalOverlay">
      <div class="modal-card">
        <h3>${title}</h3>
        <p>${desc}</p>
        <div class="modal-actions">
          <button class="secondary" id="modalCancel">${L("Отмена","Cancel")}</button>
          <button class="primary" id="modalConfirm">${confirmText}</button>
        </div>
      </div>
    </div>`;
  $("modalCancel").onclick = () => { $("modalRoot").innerHTML = ""; };
  $("modalOverlay").onclick = e => { if (e.target.id === "modalOverlay") $("modalRoot").innerHTML = ""; };
  $("modalConfirm").onclick = () => {
    $("modalRoot").innerHTML = "";
    openItem(index, true);
  };
}

/* ---------- Перемешивание вопросов и вариантов ---------- */
function ensureShuffle(qs, questions) {
  const n = questions.length;
  if (!qs.shuffle || qs.shuffle.len !== n || !Array.isArray(qs.shuffle.order)) {
    const order = shuffle(Array.from({ length: n }, (_, i) => i));
    const opts = {};
    questions.forEach((q, idx) => {
      if (Array.isArray(q.options)) {
        opts[idx] = shuffle(Array.from({ length: q.options.length }, (_, i) => i));
      }
    });
    qs.shuffle = { len: n, order, opts };
    saveSession();
  }
}

function getDisplayQuestions(qs, questions) {
  ensureShuffle(qs, questions);
  return qs.shuffle.order.map(origIdx => {
    const q = questions[origIdx];
    if (!Array.isArray(q.options)) return q;
    const perm = qs.shuffle.opts[origIdx] || q.options.map((_, i) => i);
    const options = perm.map(i => q.options[i]);
    const answer = perm.indexOf(q.answer);
    return { ...q, options, answer };
  });
}

/* ---------- Числа → китайский ---------- */
function numToChinese(n) {
  n = Math.max(0, Math.min(9999, Math.floor(n)));
  if (n === 0) return { hz:"〇", py:"líng" };
  if (n < 10) return { hz:NUM_DIGITS_HZ[n], py:NUM_DIGITS_PY[n] };
  if (n < 20) {
    const o = n % 10;
    return o === 0
      ? { hz:"十", py:"shí" }
      : { hz:"十" + NUM_DIGITS_HZ[o], py:"shí " + NUM_DIGITS_PY[o] };
  }
  if (n < 100) {
    const t = Math.floor(n / 10), o = n % 10;
    return o === 0
      ? { hz:NUM_DIGITS_HZ[t] + "十", py:NUM_DIGITS_PY[t] + " shí" }
      : { hz:NUM_DIGITS_HZ[t] + "十" + NUM_DIGITS_HZ[o], py:NUM_DIGITS_PY[t] + " shí " + NUM_DIGITS_PY[o] };
  }
  if (n < 1000) {
    const h = Math.floor(n / 100), rem = n % 100;
    let hz = NUM_DIGITS_HZ[h] + "百";
    let py = NUM_DIGITS_PY[h] + " bǎi";
    if (rem > 0) {
      if (rem < 10) {
        hz += "零" + NUM_DIGITS_HZ[rem];
        py += " líng " + NUM_DIGITS_PY[rem];
      } else {
        const inner = numToChinese(rem);
        hz += inner.hz;
        py += " " + inner.py;
      }
    }
    return { hz, py };
  }
  const th = Math.floor(n / 1000), rem = n % 1000;
  let hz = NUM_DIGITS_HZ[th] + "千";
  let py = NUM_DIGITS_PY[th] + " qiān";
  if (rem > 0) {
    if (rem < 100) {
      hz += "零";
      py += " líng";
      if (rem < 10) {
        hz += NUM_DIGITS_HZ[rem];
        py += " " + NUM_DIGITS_PY[rem];
      } else {
        const inner = numToChinese(rem);
        hz += inner.hz;
        py += " " + inner.py;
      }
    } else {
      const inner = numToChinese(rem);
      hz += inner.hz;
      py += " " + inner.py;
    }
  }
  return { hz, py };
}

applyTheme(getSavedTheme());
applyLang();
