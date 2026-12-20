/* ============================================================
   app-ui.js — рендер интерфейса
   ============================================================ */

function emptyTabHtml(title, text) {
  return `<div class="extra-wrap"><div class="empty-state">
    <div class="empty-title">${title}</div>
    <div class="empty-sub">Пока что здесь ничего нет.<br>${text}</div>
  </div></div>`;
}

/* ---------- Числа ---------- */
let numQuiz = null;
function newNumQuizQuestion() {
  const types = ["num-to-hz", "hz-to-num"];
  const type = types[Math.floor(Math.random() * types.length)];
  const pool = [];
  while (pool.length < 4) {
    let n;
    if (Math.random() < 0.7) n = Math.floor(Math.random() * 100);
    else n = Math.floor(Math.random() * 1000);
    if (!pool.includes(n)) pool.push(n);
  }
  const correct = pool[Math.floor(Math.random() * pool.length)];
  const c = numToChinese(correct);
  const options = pool.map(n => {
    const x = numToChinese(n);
    return { n, hz:x.hz, py:x.py };
  });
  numQuiz = {
    type,
    correctN: correct,
    correctHz: c.hz,
    correctPy: c.py,
    options,
    answered: false,
    selectedN: null,
    score: numQuiz ? numQuiz.score : 0,
    total: numQuiz ? numQuiz.total : 0
  };
  renderNumQuiz();
}

function renderNumbersStudy() {
  const grid0 = $("nums0to10");
  if (grid0) {
    grid0.innerHTML = Array.from({length: 11}, (_, i) => {
      const c = numToChinese(i);
      return `<div class="num-tile">
        <span class="n-hz">${i === 0 ? "〇 / 零" : c.hz}</span>
        <span class="n-py">${c.py}</span>
        <span class="n-digit">${i}</span>
        <button class="play" data-say="${c.hz}">▶</button>
      </div>`;
    }).join("");
  }
  const gridT = $("numsTens");
  if (gridT) {
    const list = [10,11,12,19,20,25,30,40,50,60,70,80,90,100,204,1000];
    gridT.innerHTML = list.map(n => {
      const c = numToChinese(n);
      return `<div class="num-tile">
        <span class="n-hz">${c.hz}</span>
        <span class="n-py">${c.py}</span>
        <span class="n-digit">${n}</span>
        <button class="play" data-say="${c.hz}">▶</button>
      </div>`;
    }).join("");
  }
  bindSpeak($("numbersSection"));
}

function renderNumQuiz() {
  const box = $("numQuizBox");
  if (!box) return;
  if (!numQuiz) { newNumQuizQuestion(); return; }
  const q = numQuiz;
  const prompt = q.type === "num-to-hz"
    ? `<span>${q.correctN}</span> <button class="play" data-say="${q.correctHz}">▶</button>`
    : `<span>${q.correctHz}</span> <small>${q.correctPy}</small> <button class="play" data-say="${q.correctHz}">▶</button>`;

  const opts = q.options.map(o => {
    if (q.type === "num-to-hz") {
      return `<button class="num-answer" data-n="${o.n}">${o.hz}<br><small style="color:var(--green)">${o.py}</small></button>`;
    }
    return `<button class="num-answer" data-n="${o.n}">${o.n}</button>`;
  }).join("");

  box.innerHTML = `
    <div class="eyebrow">ТРЕНАЖЁР · ${q.type === "num-to-hz" ? "ЧИСЛО → 汉字" : "汉字 → ЧИСЛО"}</div>
    <div class="num-quiz-prompt">${prompt}</div>
    <div class="num-answers">${opts}</div>
    <div class="feedback" id="numFeedback"></div>
    <div class="num-quiz-footer">
      <span class="sub">Счёт: <b>${q.score}</b> из <b>${q.total}</b></span>
      <button class="secondary" id="nextNumBtn">Следующее число →</button>
    </div>`;

  bindSpeak(box);
  $("nextNumBtn").onclick = () => newNumQuizQuestion();

  if (q.answered) {
    box.querySelectorAll(".num-answer").forEach(b => {
      b.disabled = true;
      const n = +b.dataset.n;
      if (n === q.correctN) b.classList.add("correct");
      if (n === q.selectedN && n !== q.correctN) b.classList.add("wrong");
    });
    $("numFeedback").textContent = q.selectedN === q.correctN
      ? "Верно! ✓"
      : `Не совсем. Правильный ответ: ${q.type === "num-to-hz" ? q.correctHz + " (" + q.correctPy + ")" : q.correctN}`;
  } else {
    box.querySelectorAll(".num-answer").forEach(b => b.onclick = () => {
      if (numQuiz.answered) return;
      const n = +b.dataset.n;
      numQuiz.answered = true;
      numQuiz.selectedN = n;
      numQuiz.total++;
      if (n === numQuiz.correctN) numQuiz.score++;
      renderNumQuiz();
    });
  }
}

/* ---------- Пиньинь ---------- */
let pinyinQuiz = null;
function newPinyinQuizQuestion() {
  let item;
  do {
    item = TONE_SYLLABLES[Math.floor(Math.random() * TONE_SYLLABLES.length)];
  } while (pinyinQuiz && pinyinQuiz.item && pinyinQuiz.item.py === item.py && TONE_SYLLABLES.length > 1);
  pinyinQuiz = {
    item,
    answered: false,
    selectedTone: null,
    score: pinyinQuiz ? pinyinQuiz.score : 0,
    total: pinyinQuiz ? pinyinQuiz.total : 0
  };
  renderPinyinQuiz();
}

function renderPinyinQuiz() {
  const box = $("pinyinQuizBox");
  if (!box) return;
  if (!pinyinQuiz) { newPinyinQuizQuestion(); return; }
  const q = pinyinQuiz;
  box.innerHTML = `
    <div class="eyebrow">ТРЕНАЖЁР · ОПРЕДЕЛИТЕ ТОН</div>
    <div class="num-quiz-prompt"><span>${q.item.py}</span> <small>${q.item.hz}</small> <button class="play" data-say="${q.item.hz}">▶</button></div>
    <div class="num-answers">
      ${[1,2,3,4].map(t => `<button class="num-answer" data-tone="${t}">${t}-й тон</button>`).join("")}
    </div>
    <div class="feedback" id="pinyinFeedback"></div>
    <div class="num-quiz-footer">
      <span class="sub">Счёт: <b>${q.score}</b> из <b>${q.total}</b></span>
      <button class="secondary" id="nextPinyinBtn">Следующий слог →</button>
    </div>`;
  bindSpeak(box);
  $("nextPinyinBtn").onclick = () => newPinyinQuizQuestion();

  if (q.answered) {
    box.querySelectorAll("[data-tone]").forEach(b => {
      b.disabled = true;
      const t = +b.dataset.tone;
      if (t === q.item.tone) b.classList.add("correct");
      if (t === q.selectedTone && t !== q.item.tone) b.classList.add("wrong");
    });
    $("pinyinFeedback").textContent = q.selectedTone === q.item.tone
      ? "Верно! ✓"
      : `Не совсем. Правильный ответ: ${q.item.tone}-й тон (${q.item.py}).`;
  } else {
    box.querySelectorAll("[data-tone]").forEach(b => b.onclick = () => {
      if (pinyinQuiz.answered) return;
      const t = +b.dataset.tone;
      pinyinQuiz.answered = true;
      pinyinQuiz.selectedTone = t;
      pinyinQuiz.total++;
      if (t === pinyinQuiz.item.tone) pinyinQuiz.score++;
      renderPinyinQuiz();
    });
  }
}

function renderPinyinTab(box) {
  if (!state.doneLessons.includes(0)) {
    box.innerHTML = emptyTabHtml("Пиньинь", "Пройдите Урок 1 — и здесь появятся тоны, правила постановки знаков тона, инициали, финали и тренажёр тонов.");
    return;
  }
  box.innerHTML = `
    <div class="extra-wrap">
      <div class="numbers-card">
        <h3>Тоны</h3>
        <p class="sub" style="margin:-4px 0 0">В китайском слог произносится с одним из тонов — от тона зависит значение слова.</p>
        <div class="tone-grid">
          <div class="tone-tile"><span class="tone-num">1-й тон</span><span class="tone-hz">mā 妈</span><span class="tone-desc">высокий и ровный</span><button class="play" data-say="妈">▶</button></div>
          <div class="tone-tile"><span class="tone-num">2-й тон</span><span class="tone-hz">má 麻</span><span class="tone-desc">поднимается вверх</span><button class="play" data-say="麻">▶</button></div>
          <div class="tone-tile"><span class="tone-num">3-й тон</span><span class="tone-hz">mǎ 马</span><span class="tone-desc">падает и поднимается</span><button class="play" data-say="马">▶</button></div>
          <div class="tone-tile"><span class="tone-num">4-й тон</span><span class="tone-hz">mà 骂</span><span class="tone-desc">резко падает вниз</span><button class="play" data-say="骂">▶</button></div>
        </div>
        <p class="sub" style="margin-top:8px">В пиньине тон обозначается знаком над гласной: ā á ǎ à.</p>
      </div>

      <div class="numbers-card">
        <h3>Куда ставить знак тона</h3>
        <ul class="rule-list">
          <li>Сначала ищем <b>a</b> → знак на a: mā, tā, hǎo.</li>
          <li>Если a нет — ищем <b>o</b> или <b>e</b>: wǒ, hē, gē.</li>
          <li>Если i и u вместе — знак на <b>втором</b>: liù, guì.</li>
          <li>В слоге с <b>ü</b> знак на ü: nǚ. После j, q, x, y точки у ü не пишутся (ju, qu, xu, yu), но тон ставится над u.</li>
        </ul>
      </div>

      <div class="numbers-card">
        <h3>Инициали (начальные согласные)</h3>
        <div class="py-chips">
          <span class="py-chip"><b>b</b>不 bù</span>
          <span class="py-chip"><b>p</b>朋友 péngyou</span>
          <span class="py-chip"><b>m</b>忙 máng</span>
          <span class="py-chip"><b>f</b>咖啡 kāfēi</span>
          <span class="py-chip"><b>d</b>都 dōu</span>
          <span class="py-chip"><b>t</b>他 tā</span>
          <span class="py-chip"><b>n</b>你 nǐ</span>
          <span class="py-chip"><b>l</b>老师 lǎoshī</span>
          <span class="py-chip"><b>g</b>哥哥 gēge</span>
          <span class="py-chip"><b>k</b>咖啡 kāfēi</span>
          <span class="py-chip"><b>h</b>好 hǎo</span>
          <span class="py-chip"><b>j</b>京剧 jīngjù</span>
          <span class="py-chip"><b>q</b>请问 qǐngwèn</span>
          <span class="py-chip"><b>x</b>谢谢 xièxie</span>
          <span class="py-chip"><b>zh</b>这 zhè</span>
          <span class="py-chip"><b>ch</b>餐厅 cāntīng</span>
          <span class="py-chip"><b>sh</b>是 shì</span>
          <span class="py-chip"><b>r</b>认识 rènshi</span>
          <span class="py-chip"><b>z</b>再见 zàijiàn</span>
          <span class="py-chip"><b>c</b>层 céng</span>
          <span class="py-chip"><b>s</b>宿舍 sùshè</span>
          <span class="py-chip"><b>y</b>有 yǒu</span>
          <span class="py-chip"><b>w</b>我 wǒ</span>
        </div>
      </div>

      <div class="numbers-card">
        <h3>Основные финали (гласные части)</h3>
        <div class="py-chips">
          <span class="py-chip"><b>a</b>他 tā</span>
          <span class="py-chip"><b>o</b>我 wǒ</span>
          <span class="py-chip"><b>e</b>哥哥 gēge</span>
          <span class="py-chip"><b>i</b>你 nǐ</span>
          <span class="py-chip"><b>u</b>不 bù</span>
          <span class="py-chip"><b>ü</b>女 nǚ</span>
          <span class="py-chip"><b>ai</b>太 tài</span>
          <span class="py-chip"><b>ei</b>咖啡 kāfēi</span>
          <span class="py-chip"><b>ao</b>好 hǎo</span>
          <span class="py-chip"><b>ou</b>都 dōu</span>
          <span class="py-chip"><b>an</b>餐厅 cāntīng</span>
          <span class="py-chip"><b>en</b>什么 shénme</span>
          <span class="py-chip"><b>ang</b>忙 máng</span>
          <span class="py-chip"><b>eng</b>朋友 péngyou</span>
          <span class="py-chip"><b>ong</b>宋华 Sòng Huá</span>
          <span class="py-chip"><b>ie</b>谢谢 xièxie</span>
          <span class="py-chip"><b>iao</b>叫 jiào</span>
          <span class="py-chip"><b>iu</b>球 qiú</span>
          <span class="py-chip"><b>ian</b>再见 zàijiàn</span>
          <span class="py-chip"><b>in</b>林娜 Lín Nà</span>
          <span class="py-chip"><b>ing</b>京剧 jīngjù</span>
          <span class="py-chip"><b>uo</b>坐 zuò</span>
          <span class="py-chip"><b>ui</b>贵姓 guìxìng</span>
        </div>
        <p class="sub" style="margin-top:8px">Полная таблица финалей шире — постепенно вы встретите их в словах уроков.</p>
      </div>

      <div class="numbers-card">
        <h3>Тренажёр тонов</h3>
        <div class="num-quiz-box" id="pinyinQuizBox"></div>
      </div>
    </div>`;
  renderPinyinQuiz();
}

/* ---------- Фразы ---------- */
function renderPhrasesTab(box) {
  const unlocked = phraseGroups.filter(g => state.doneLessons.includes(g.lesson));
  if (!unlocked.length) {
    box.innerHTML = emptyTabHtml("Фразы", "Пройдите первый урок — и здесь появятся готовые фразы для общения из пройденных уроков.");
    return;
  }
  box.innerHTML = `<div class="extra-wrap">
    <div class="numbers-card">
      <h3>Фразы для общения</h3>
      <p class="sub" style="margin:-4px 0 6px">Фразы из пройденных уроков: слушайте и повторяйте.</p>
      ${unlocked.map(g => `
        <div class="grammar-lesson">${g.title}</div>
        ${g.items.map(it => `
          <div class="phrase-row">
            <div class="phrase-main">
              <div class="phrase-hz">${it[0]}</div>
              <div class="phrase-py">${it[1]}</div>
              <div class="phrase-ru">${it[2]}</div>
            </div>
            <button class="play" data-say="${it[0]}">▶</button>
          </div>
        `).join("")}
      `).join("")}
    </div>
  </div>`;
}

/* ---------- Грамматика ---------- */
function renderGrammarTab(box) {
  const doneSet = new Set(state.doneLessons);
  const unlocked = grammarRules.filter(r => doneSet.has(r.lesson));
  if (!unlocked.length) {
    box.innerHTML = emptyTabHtml("Грамматика", "Пройдите первый урок — и здесь появятся грамматические правила из пройденных уроков.");
    return;
  }
  const byLesson = {};
  unlocked.forEach(r => {
    if (!byLesson[r.lesson]) byLesson[r.lesson] = [];
    byLesson[r.lesson].push(r);
  });
  const lockedLessons = lessons.map((_, i) => i).filter(i => !doneSet.has(i) && grammarRules.some(r => r.lesson === i));
  const parts = [];
  Object.keys(byLesson).sort((a,b)=>a-b).forEach(li => {
    parts.push(`<div class="grammar-lesson">Урок ${+li + 1} · ${lessons[li].title}</div>`);
    byLesson[li].forEach(r => {
      parts.push(`<div class="rule-card">
        <div class="rule-title">${r.title}</div>
        <div class="rule-formula">${r.formula}</div>
        <div class="rule-ex">${r.ex}</div>
        <div class="rule-ex-py">${r.py}</div>
        <div class="rule-ru">${r.ru}</div>
      </div>`);
    });
  });
  if (lockedLessons.length) {
    parts.push(`<div class="note" style="margin-top:12px"><b>Дальше:</b> правила из уроков ${lockedLessons.map(i=>i+1).join(", ")} появятся здесь после их прохождения.</div>`);
  }
  box.innerHTML = `<div class="extra-wrap"><div class="numbers-card">
    <h3>Грамматика</h3>
    <p class="sub" style="margin:-4px 0 8px">Короткие правила из уже пройденных уроков.</p>
    ${parts.join("")}
  </div></div>`;
}

/* ---------- Прописи + ключи ---------- */
const WRITE_FONT = '"PingFang SC","Noto Sans CJK SC","Microsoft YaHei","SimHei",sans-serif';
let writeMode = "trace";
let writeSelectedIdx = 0;

function renderWritingTab(box) {
  const known = getKnownLessons();
  const knownWords = [];
  known.forEach(idx => {
    (data[lessons[idx].kind].words || []).forEach(w => knownWords.push({ ...w, lesson: idx }));
  });

  const radicalsHtml = `<div class="numbers-card">
      <h3>Ключи (部首)</h3>
      <p class="sub" style="margin:-4px 0 8px">Ключ — повторяющийся элемент иероглифа. Он часто подсказывает значение или произношение.</p>
      <div class="rad-grid">${radicalsData.map(r => `<div class="rad-card">
        <div class="rad-char">${r.r}</div>
        <div class="rad-name">${r.name}</div>
        ${r.ex.map(e => `<div class="rad-ex"><b>${e[0]}</b> <span>${e[1]}</span> — ${e[2]} <button class="play" data-say="${e[0]}">▶</button></div>`).join("")}
      </div>`).join("")}</div>
    </div>
    <div class="numbers-card">
      <h3>Порядок черт</h3>
      <ul class="rule-list">
        <li><b>Сверху вниз:</b> 三, 是.</li>
        <li><b>Слева направо:</b> 你, 好, 妈.</li>
        <li><b>Горизонтальная раньше вертикальной:</b> 十.</li>
        <li><b>Снаружи внутрь:</b> 问, 间.</li>
        <li><b>Замыкающая черта последней:</b> 口, 日.</li>
        <li><b>Точка/маленькая черта сверху — первой:</b> 字, 宿.</li>
      </ul>
    </div>
    <div class="numbers-card">
      <h3>Структуры иероглифов</h3>
      <ul class="rule-list">
        <li><b>Левая и правая части:</b> 你, 他, 好, 妈.</li>
        <li><b>Верхняя и нижняя части:</b> 是, 爸.</li>
        <li><b>Рамка вокруг:</b> 问, 间.</li>
        <li><b>Простые иероглифы:</b> 人, 口, 日, 女.</li>
      </ul>
    </div>`;

  if (!knownWords.length) {
    box.innerHTML = `<div class="extra-wrap">
      ${radicalsHtml}
      <div class="empty-state">
        <div class="empty-title">Прописи</div>
        <div class="empty-sub">Пока что здесь ничего нет.<br>Пройдите первый урок — и здесь появится тренажёр письма по выученным словам.</div>
      </div>
    </div>`;
    bindSpeak(box);
    return;
  }

  if (writeSelectedIdx >= knownWords.length) writeSelectedIdx = 0;
  const options = knownWords.map((w, i) => `<option value="${i}" ${i === writeSelectedIdx ? "selected" : ""}>${w[0]} · ${w[1]} — ${w[2]}</option>`).join("");

  box.innerHTML = `<div class="extra-wrap">
    ${radicalsHtml}
    <div class="numbers-card">
      <h3>Прописи</h3>
      <p class="sub" style="margin:-4px 0 8px">Выберите слово из пройденных уроков. Сначала обводите силуэт, затем попробуйте писать по памяти и проверьте аккуратность.</p>
      <div class="write-controls">
        <select id="writeSelect" class="secondary" style="max-width:100%">${options}</select>
        <button class="secondary" id="writeClear">Очистить</button>
      </div>
      <div class="write-mode-row">
        <button class="write-mode-btn ${writeMode === "trace" ? "active" : ""}" data-wmode="trace">Обводка</button>
        <button class="write-mode-btn ${writeMode === "memory" ? "active" : ""}" data-wmode="memory">По памяти</button>
      </div>
      <div class="write-canvas-grid" id="writeCanvasGrid"></div>
      <div class="write-actions">
        <button class="primary" id="writeCheck">Проверить аккуратность</button>
      </div>
      <div class="feedback" id="writeFeedback"></div>
    </div>
  </div>`;

  bindSpeak(box);

  const select = $("writeSelect");
  const grid = $("writeCanvasGrid");
  const feedbackEl = $("writeFeedback");
  const SIZE = 240;

  let charBoxes = [];

  function drawGridAndGuide(bgCtx, char, showGuide) {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const w = SIZE, h = SIZE;
    bgCtx.clearRect(0, 0, w, h);
    bgCtx.strokeStyle = isDark ? "#4b303d" : "#f2dce5";
    bgCtx.lineWidth = 1;
    bgCtx.setLineDash([5, 5]);
    bgCtx.beginPath();
    bgCtx.moveTo(w / 2, 0); bgCtx.lineTo(w / 2, h);
    bgCtx.moveTo(0, h / 2); bgCtx.lineTo(w, h / 2);
    bgCtx.moveTo(0, 0); bgCtx.lineTo(w, h);
    bgCtx.moveTo(w, 0); bgCtx.lineTo(0, h);
    bgCtx.stroke();
    bgCtx.setLineDash([]);

    if (!showGuide) return;

    bgCtx.font = `bold 175px ${WRITE_FONT}`;
    bgCtx.textAlign = "center";
    bgCtx.textBaseline = "middle";
    bgCtx.fillStyle = isDark ? "rgba(234,113,156,0.18)" : "#fbe3ec";
    bgCtx.fillText(char, w / 2, h / 2 + 8);
    bgCtx.lineWidth = 2;
    bgCtx.strokeStyle = isDark ? "#e56b96" : "#e4a2bf";
    bgCtx.strokeText(char, w / 2, h / 2 + 8);
  }

  function renderCharacterBoxes() {
    const word = knownWords[writeSelectedIdx];
    if (!word) return;
    const chars = Array.from(word[0]);
    grid.innerHTML = "";
    charBoxes = [];
    feedbackEl.textContent = "";

    chars.forEach((char) => {
      const box = document.createElement("div");
      box.className = "write-box";
      const bg = document.createElement("canvas");
      bg.className = "bg-canvas";
      bg.width = SIZE; bg.height = SIZE;
      const fg = document.createElement("canvas");
      fg.className = "fg-canvas";
      fg.width = SIZE; fg.height = SIZE;
      box.appendChild(bg);
      box.appendChild(fg);
      grid.appendChild(box);

      const bgCtx = bg.getContext("2d");
      const fgCtx = fg.getContext("2d");
      drawGridAndGuide(bgCtx, char, writeMode === "trace");

      const ctxState = { char, bg, fg, bgCtx, fgCtx, drawing: false };

      const getPos = (e) => {
        const rect = fg.getBoundingClientRect();
        const x = (e.clientX - rect.left) * (fg.width / rect.width);
        const y = (e.clientY - rect.top) * (fg.height / rect.height);
        return { x, y };
      };

      fg.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        ctxState.drawing = true;
        const p = getPos(e);
        fgCtx.beginPath();
        fgCtx.moveTo(p.x, p.y);
        fgCtx.lineWidth = 11;
        fgCtx.lineCap = "round";
        fgCtx.lineJoin = "round";
        fgCtx.strokeStyle = document.documentElement.getAttribute("data-theme") === "dark" ? "#f8eaf0" : "#38242e";
      });

      fg.addEventListener("pointermove", (e) => {
        if (!ctxState.drawing) return;
        e.preventDefault();
        const p = getPos(e);
        fgCtx.lineTo(p.x, p.y);
        fgCtx.stroke();
      });

      const endDraw = () => { ctxState.drawing = false; };
      fg.addEventListener("pointerup", endDraw);
      fg.addEventListener("pointerleave", endDraw);
      fg.addEventListener("pointercancel", endDraw);

      charBoxes.push(ctxState);
    });
  }

  function clearAll() {
    charBoxes.forEach(b => b.fgCtx.clearRect(0, 0, SIZE, SIZE));
    feedbackEl.textContent = "";
  }

  function buildReferenceMask(char) {
    const G = 56;
    const ref = document.createElement("canvas");
    ref.width = G; ref.height = G;
    const rctx = ref.getContext("2d");
    rctx.clearRect(0, 0, G, G);
    rctx.font = `bold 40px ${WRITE_FONT}`;
    rctx.textAlign = "center";
    rctx.textBaseline = "middle";
    rctx.fillStyle = "#000";
    rctx.fillText(char, G / 2, G / 2 + 2);
    const data = rctx.getImageData(0, 0, G, G).data;
    const mask = Array.from({ length: G }, () => new Array(G).fill(false));
    let refCount = 0;
    for (let y = 0; y < G; y++) {
      for (let x = 0; x < G; x++) {
        const a = data[(y * G + x) * 4 + 3];
        if (a > 20) { mask[y][x] = true; refCount++; }
      }
    }
    const dil = Array.from({ length: G }, () => new Array(G).fill(false));
    const R = 2;
    for (let y = 0; y < G; y++) {
      for (let x = 0; x < G; x++) {
        if (!mask[y][x]) continue;
        for (let dy = -R; dy <= R; dy++) {
          for (let dx = -R; dx <= R; dx++) {
            const ny = y + dy, nx = x + dx;
            if (ny >= 0 && ny < G && nx >= 0 && nx < G) dil[ny][nx] = true;
          }
        }
      }
    }
    return { mask, dil, refCount, G };
  }

  function checkAccuracy() {
    if (!charBoxes.length) return;
    const results = [];
    let empty = false;

    charBoxes.forEach(box => {
      const G = 56;
      const fgCanvasSmall = document.createElement("canvas");
      fgCanvasSmall.width = G; fgCanvasSmall.height = G;
      const sctx = fgCanvasSmall.getContext("2d");
      sctx.clearRect(0, 0, G, G);
      sctx.drawImage(box.fg, 0, 0, G, G);
      const uData = sctx.getImageData(0, 0, G, G).data;
      const ref = buildReferenceMask(box.char);
      const uMask = Array.from({ length: G }, () => new Array(G).fill(false));
      let userPixels = 0, userOnRef = 0;

      for (let y = 0; y < G; y++) {
        for (let x = 0; x < G; x++) {
          const a = uData[(y * G + x) * 4 + 3];
          if (a > 35) {
            uMask[y][x] = true;
            userPixels++;
            if (ref.dil[y][x]) userOnRef++;
          }
        }
      }

      if (userPixels < 12) {
        empty = true;
        results.push(0);
        return;
      }

      const precision = userOnRef / userPixels;
      let covered = 0;
      const R = 2;
      for (let y = 0; y < G; y++) {
        for (let x = 0; x < G; x++) {
          if (!ref.mask[y][x]) continue;
          let hit = false;
          for (let dy = -R; dy <= R && !hit; dy++) {
            for (let dx = -R; dx <= R && !hit; dx++) {
              const ny = y + dy, nx = x + dx;
              if (ny >= 0 && ny < G && nx >= 0 && nx < G && uMask[ny][nx]) hit = true;
            }
          }
          if (hit) covered++;
        }
      }
      const recall = ref.refCount ? covered / ref.refCount : 0;
      const density = userPixels / (G * G);
      const densityPenalty = density > 0.35 ? 0.7 : 1;

      let score = Math.round((precision * 0.55 + recall * 0.45) * densityPenalty * 100);
      score = Math.max(0, Math.min(100, score));
      results.push(score);
    });

    if (empty) {
      feedbackEl.style.color = "var(--green)";
      feedbackEl.textContent = "Напишите иероглиф в квадрате, а затем нажмите «Проверить».";
      return;
    }

    const avg = Math.round(results.reduce((s, x) => s + x, 0) / results.length);
    let msg = "";
    if (avg >= 85) msg = "Отлично! Очень аккуратно и точно.";
    else if (avg >= 70) msg = "Хорошо! Попробуйте ещё чуть точнее следовать контуру.";
    else if (avg >= 50) msg = "Неплохо, но старайтесь не выходить за силуэт и прописывать все части.";
    else msg = "Пока далеко от образца — очистите и попробуйте ещё раз, следя за контуром.";

    feedbackEl.style.color = "var(--green)";
    feedbackEl.textContent = `Точность: ${avg}% — ${msg}`;
  }

  select.onchange = () => {
    writeSelectedIdx = +select.value;
    renderCharacterBoxes();
  };

  box.querySelectorAll("[data-wmode]").forEach(btn => btn.onclick = () => {
    writeMode = btn.dataset.wmode;
    box.querySelectorAll("[data-wmode]").forEach(b => b.classList.toggle("active", b.dataset.wmode === writeMode));
    renderCharacterBoxes();
  });

  $("writeClear").onclick = clearAll;
  $("writeCheck").onclick = checkAccuracy;

  renderCharacterBoxes();
}

/* ---------- Словарь ---------- */
let dictQuery = "";
let dictLessonFilter = "all";

function getKnownLessons() {
  return lessons.map((_, i) => i).filter(i => state.doneLessons.includes(i));
}

function renderDictResults() {
  const res = $("dictResults"); const count = $("dictCount");
  if (!res) return;
  const q = dictQuery.trim().toLowerCase();
  const known = getKnownLessons();
  if (dictLessonFilter !== "all" && !known.includes(dictLessonFilter)) {
    dictLessonFilter = "all";
  }

  const groups = [];
  let totalKnown = 0;
  known.forEach(idx => {
    const words = data[lessons[idx].kind].words || [];
    totalKnown += words.length;
    if (dictLessonFilter !== "all" && dictLessonFilter !== idx) return;
    const list = words.filter(w => {
      const hay = (w[0] + " " + w[1] + " " + w[2]).toLowerCase();
      return !q || hay.includes(q);
    });
    if (list.length) groups.push({ idx, words: list });
  });

  const shown = groups.reduce((s, g) => s + g.words.length, 0);
  count.textContent = `Показано: ${shown} из ${totalKnown} слов из ${known.length} пройденных уроков`;

  if (!groups.length) {
    res.innerHTML = `<div class="dict-empty">${totalKnown ? "Ничего не найдено." : "Пройдите первый урок — и его слова появятся здесь."}</div>`;
    return;
  }

  res.innerHTML = groups.map(g => `
    <div class="grammar-lesson">Урок ${g.idx + 1} · ${lessons[g.idx].title}</div>
    ${g.words.map(w => `
      <div class="dict-row">
        <span class="hanzi">${w[0]}</span>
        <span class="pinyin">${w[1]}</span>
        <span class="dict-ru">${w[2]}</span>
        <span class="dict-lesson">Урок ${g.idx + 1}</span>
        <button class="play" data-say="${w[0]}">▶</button>
      </div>
    `).join("")}
  `).join("");
  bindSpeak(res);
}

function renderDictionaryTab(box) {
  const known = getKnownLessons();
  if (!known.length) {
    box.innerHTML = emptyTabHtml("Словарь", "Пройдите первый урок — и его слова автоматически появятся в словаре.");
    return;
  }
  const totalKnown = known.reduce((s, idx) => s + (data[lessons[idx].kind].words || []).length, 0);
  if (dictLessonFilter !== "all" && !known.includes(dictLessonFilter)) dictLessonFilter = "all";

  const chips = [
    `<button class="dict-chip ${dictLessonFilter === "all" ? "active" : ""}" data-dict-lesson="all">Все уроки (${totalKnown})</button>`,
    ...lessons.map((l, idx) => {
      const isKnown = known.includes(idx);
      const count = (data[l.kind].words || []).length;
      if (isKnown) {
        return `<button class="dict-chip ${dictLessonFilter === idx ? "active" : ""}" data-dict-lesson="${idx}">Урок ${idx + 1} (${count})</button>`;
      }
      return `<button class="dict-chip locked" disabled>🔒 Урок ${idx + 1}</button>`;
    })
  ].join("");

  box.innerHTML = `<div class="extra-wrap"><div class="numbers-card">
    <h3>Словарь</h3>
    <p class="sub" style="margin:-4px 0 6px">Слова из пройденных уроков добавляются сюда автоматически. Ищите по иероглифам, пиньиню или переводу.</p>
    <input class="translation-input" id="dictInput" placeholder="Например: 你好, nǐ, привет..." value="${escapeAttr(dictQuery)}">
    <div class="dict-filters">${chips}</div>
    <div class="sub" id="dictCount"></div>
    <div class="dict-results" id="dictResults"></div>
    ${known.length < lessons.length ? `<div class="note" style="margin-top:12px"><b>Словарь растёт:</b> после прохождения каждого нового урока его слова автоматически добавляются сюда.</div>` : ""}
  </div></div>`;

  const input = $("dictInput");
  input.oninput = () => { dictQuery = input.value; renderDictResults(); };
  box.querySelectorAll("[data-dict-lesson]").forEach(b => b.onclick = () => {
    dictLessonFilter = b.dataset.dictLesson === "all" ? "all" : +b.dataset.dictLesson;
    renderDictionaryTab(box);
  });
  renderDictResults();
}

/* ---------- Вкладки главной ---------- */
function renderHomeTabs() {
  const box = $("homeTabs");
  if (!box) return;
  box.innerHTML = getTabs().map(t =>
    `<button class="home-tab ${state.homeTab === t.id ? "active" : ""}" data-tab="${t.id}">${t.label}</button>`
  ).join("");
  box.querySelectorAll(".home-tab").forEach(b => b.onclick = () => {
    const t = getTabs().find(x => x.id === b.dataset.tab);
    if (!t) return;
    state.homeTab = t.id;
    saveSession();
    render();
  });
}

function renderExtraTab(tab) {
  const box = $("extraSection");
  if (!box) return;
  if (tab === "pinyin") renderPinyinTab(box);
  else if (tab === "phrases") renderPhrasesTab(box);
  else if (tab === "grammar") renderGrammarTab(box);
  else if (tab === "writing") renderWritingTab(box);
  else if (tab === "dictionary") renderDictionaryTab(box);
  bindSpeak(box);
}

/* ---------- Главная ---------- */
function renderHome() {
  const total = courseItems.length;
  const dc = state.doneLessons.length + state.doneCheckpoints.length;
  const pct = total ? Math.round(dc / total * 100) : 0;

  $("progressPct").textContent = pct + "%";
  $("homeProgressBar").style.width = pct + "%";
  $("progressDetails").textContent = `${dc} из ${total}`;
  $("progressBreakdown").textContent =
    `Уроки ${state.doneLessons.length}/${lessons.length} · К/Р ${state.doneCheckpoints.length}/${totalCheckpoints}`;
  $("lastScoreMini").textContent = state.lastScore || "—";

  const w = getDailyWord();
  $("dailyHanzi").textContent = w.hanzi;
  $("dailyPinyin").textContent = w.pinyin;
  $("dailyMeaning").textContent = w.meaning;
  $("dailyPlay").onclick = () => speak(w.hanzi);

  renderHomeTabs();

  const tab = state.homeTab;
  const isCourse = tab === "course";
  const isNumbers = tab === "numbers";
  const isExtra = !isCourse && !isNumbers;

  $("courseSection").style.display = isCourse ? "block" : "none";
  $("numbersSection").style.display = isNumbers ? "block" : "none";
  $("extraSection").style.display = isExtra ? "block" : "none";
  $("courseFooter").style.display = isCourse ? "block" : "none";

  if (isNumbers) {
    renderNumbersStudy();
    renderNumQuiz();
    return;
  }
  if (isExtra) {
    renderExtraTab(tab);
    return;
  }

  $("courseList").innerHTML = courseItems.map((it, i) => {
    const complete = it.type === "lesson"
      ? state.doneLessons.includes(it.idx)
      : state.doneCheckpoints.includes(it.cpNum);

    let num, titleHtml, pyHtml = "", subHtml;
    if (it.type === "lesson") {
      const cn = getLessonCn(it.idx);
      num = String(it.idx + 1).padStart(2, "0");
      titleHtml = `${cn.hanzi} · Урок ${it.idx + 1}`;
      pyHtml = `<div class="item-sub-py">${cn.pinyin}</div>`;
      subHtml = it.title;
    } else {
      num = "К/Р";
      titleHtml = it.name;
      subHtml = it.desc;
    }

    const badge = complete
      ? `<span class="done-badge">${it.type === "lesson" ? "Урок пройден ✓" : "Пройдена ✓"}</span>`
      : "";
    return `<button class="course-item ${it.type === "checkpoint" ? "checkpoint" : ""} ${complete ? "completed" : ""}" data-i="${i}">
      <span class="item-num">${num}</span>
      <span class="item-main">
        <div class="item-title">${titleHtml}</div>
        ${pyHtml}
        <div class="item-sub">${subHtml}</div>
      </span>
      ${badge}
    </button>`;
  }).join("");

  document.querySelectorAll(".course-item").forEach(b => b.onclick = () => {
    const index = +b.dataset.i;
    const it = courseItems[index];
    const complete = it.type === "lesson"
      ? state.doneLessons.includes(it.idx)
      : state.doneCheckpoints.includes(it.cpNum);
    if (complete) showReviewModal(index);
    else openItem(index, false);
  });
}

/* ---------- Страница урока / контрольной ---------- */
function renderItem() {
  const item = courseItems[state.current];
  const c = $("tabContent");

  if (item.type === "lesson") {
    const l = lessons[item.idx];
    const d = data[l.kind];
    const lp = getLP(l.kind);
    const done = state.doneLessons.includes(item.idx);

    $("lessonKicker").textContent = `МОДУЛЬ ${String(item.idx + 1).padStart(2, "0")}`;
    $("lessonTitle").textContent = l.title;
    $("lessonDesc").textContent = l.desc;
    $("lessonStatus").textContent = done
      ? "Урок пройден ✓"
      : `Пройдено этапов: ${[lp.dialogViewed, lp.vocabViewed, lp.quizDone].filter(Boolean).length}/3`;

    const stages = [
      { id: "dialog", label: "Диалоги", done: lp.dialogViewed },
      { id: "vocab", label: "Слова", done: lp.vocabViewed },
      { id: "quiz", label: "Тест", done: lp.quizDone }
    ];
    $("lessonTabs").innerHTML = stages.map(s =>
      `<button class="tab ${state.stage === s.id ? "active" : ""}" data-stage="${s.id}">${s.done ? "✓ " : ""}${s.label}</button>`
    ).join("");
    document.querySelectorAll("#lessonTabs .tab").forEach(b => b.onclick = () => {
      state.stage = normalizeStage(b.dataset.stage);
      if (state.stage === "vocab") markStage(l.kind, "vocab");
      if (state.stage === "dialog") markStage(l.kind, "dialog");
      saveSession();
      render();
    });

    if (state.stage === "dialog") {
      markStage(l.kind, "dialog");
      const allOtherDone = lp.vocabViewed && lp.quizDone;
      const textsHtml = d.texts.map(txt => `
        <div class="dialog-section">
          <div class="dialog-title">${txt.title}</div>
          ${txt.lines.map(dl => `
            <div class="dialog-line">
              <div class="dialog-speaker">${dl.speaker}</div>
              <div class="dialog-text">
                <div class="dialog-hanzi">${dl.hanzi}</div>
                <div class="dialog-py">${dl.pinyin}</div>
                <div class="dialog-ru">${dl.ru}</div>
              </div>
            </div>
          `).join("")}
        </div>
      `).join("");

      c.innerHTML = `
        <div class="note"><b>Диалоги урока.</b> Прочитайте оба текста вслух, следя за пиньинем и переводом.</div>
        ${textsHtml}
        <div style="margin-top:14px;text-align:right">
          ${allOtherDone
            ? `<button class="primary" id="finishLessonBtn">Завершить урок и вернуться к списку ✓</button>`
            : `<button class="secondary" id="goVocabBtn">Далее: Слова →</button>`}
        </div>`;
      if (allOtherDone) {
        $("finishLessonBtn").onclick = () => {
          completeLessonIfReady(item.idx);
          goHome(done ? "Урок повторён ✓" : `Урок ${item.idx + 1} пройден! ✓`);
        };
      } else {
        $("goVocabBtn").onclick = () => {
          state.stage = "vocab";
          saveSession();
          render();
        };
      }
    }

    if (state.stage === "vocab") {
      markStage(l.kind, "vocab");
      const allOtherDone = lp.dialogViewed && lp.quizDone;
      c.innerHTML = `
        <div class="note"><b>Новые слова урока.</b> Прослушайте произношение и запомните иероглифы.</div>
        <table class="vocab">
          <thead><tr><th>Иероглиф</th><th>Пиньинь</th><th>Значение</th><th></th></tr></thead>
          <tbody>${d.words.map(w => `
            <tr><td class="hanzi">${w[0]}</td><td class="pinyin">${w[1]}</td><td>${w[2]}</td>
            <td><button class="play" data-say="${w[0]}">▶</button></td></tr>
          `).join("")}</tbody>
        </table>
        <div style="margin-top:16px;text-align:right">
          ${allOtherDone
            ? `<button class="primary" id="finishLessonBtn">Завершить урок и вернуться к списку ✓</button>`
            : `<button class="secondary" id="goQuizBtn">Далее: Тест →</button>`}
        </div>`;
      if (allOtherDone) {
        $("finishLessonBtn").onclick = () => {
          completeLessonIfReady(item.idx);
          goHome(done ? "Урок повторён ✓" : `Урок ${item.idx + 1} пройден! ✓`);
        };
      } else {
        $("goQuizBtn").onclick = () => {
          state.stage = "quiz";
          saveSession();
          render();
        };
      }
    }

    if (state.stage === "quiz") {
      const qs = ensureLessonQuiz(item.idx);
      const total = qs.questions ? qs.questions.length : 0;

      if (qs.completed) {
        const passed = !!qs.passed;
        if (!passed) {
          c.innerHTML = `
            <div class="note">
              <h3>Тест не сдан</h3>
              <p>Правильных ответов: <b>${qs.correct} из ${total}</b>.</p>
              <p>Нужно не меньше <b>${passThreshold(total)}</b> (70%). Урок пока не засчитан.</p>
              <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">
                <button class="primary" id="again">Пройти тест ещё раз</button>
                <button class="secondary" id="backFromQuiz">Вернуться к списку</button>
              </div>
            </div>`;
          $("again").onclick = () => { resetLessonQuiz(item.idx); render(); };
          $("backFromQuiz").onclick = () => goHome();
        } else {
          const missing = [];
          if (!lp.dialogViewed) missing.push(["dialog","Диалоги"]);
          if (!lp.vocabViewed) missing.push(["vocab","Слова"]);
          c.innerHTML = `
            <div class="note">
              <h3>Тест сдан!</h3>
              <p>Ваш результат: <b>${qs.correct} из ${total}</b>.</p>
              ${done
                ? "<p><b>Урок пройден ✓</b></p>"
                : missing.length
                  ? `<p>Чтобы урок засчитался, осталось завершить этапы: ${missing.map(m => m[1]).join(", ")}.</p>
                     <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
                       ${missing.map(m => `<button class="primary" data-miss="${m[0]}">Перейти: ${m[1]}</button>`).join("")}
                       <button class="secondary" id="forceFinishBtn">Засчитать все этапы и завершить</button>
                     </div>`
                  : "<p><b>Урок пройден ✓</b></p>"}
              <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">
                <button class="secondary" id="again">Пройти тест ещё раз</button>
                <button class="primary" id="backFromQuiz">Вернуться к списку</button>
              </div>
            </div>`;
          document.querySelectorAll("[data-miss]").forEach(b => b.onclick = () => {
            state.stage = normalizeStage(b.dataset.miss);
            saveSession();
            render();
          });
          const forceBtn = $("forceFinishBtn");
          if (forceBtn) {
            forceBtn.onclick = () => {
              lp.dialogViewed = true; lp.vocabViewed = true; lp.quizDone = true;
              completeLessonIfReady(item.idx);
              goHome(`Урок ${item.idx + 1} пройден! ✓`);
            };
          }
          $("again").onclick = () => { resetLessonQuiz(item.idx); render(); };
          $("backFromQuiz").onclick = () => goHome();
        }
      } else {
        renderQuizBlock(c, qs.questions, qs, "Завершить урок →", () => {
          const totalNow = qs.questions.length;
          const passed = qs.correct >= passThreshold(totalNow);
          qs.completed = true;
          qs.passed = passed;
          qs.total = totalNow;
          if (passed) {
            lp.quizDone = true;
            saveSession();
            if (isLessonComplete(l.kind)) {
              completeLessonIfReady(item.idx);
              goHome(done ? "Урок повторён ✓" : `Урок ${item.idx + 1} пройден! ✓`);
            } else {
              render();
            }
          } else {
            if (!state.doneLessons.includes(item.idx)) lp.quizDone = false;
            saveSession();
            render();
          }
        });
      }
    }

    bindSpeak(c);
    return;
  }

  /* Контрольная */
  const qs = getCPState(item);
  const total = qs.questions.length;
  const done = state.doneCheckpoints.includes(item.cpNum);

  $("lessonKicker").textContent = `КОНТРОЛЬНАЯ ${item.cpNum} ИЗ ${totalCheckpoints}`;
  $("lessonTitle").textContent = item.title;
  $("lessonDesc").textContent = item.desc;
  $("lessonStatus").textContent = done ? "Пройдена ✓" : `Вопрос ${Math.min(qs.idx + 1, total)} из ${total}`;
  $("lessonTabs").innerHTML = "";

  if (qs.completed) {
    if (!qs.passed) {
      c.innerHTML = `
        <div class="note">
          <h3>Контрольная не сдана</h3>
          <p>Правильных ответов: <b>${qs.correct} из ${total}</b>.</p>
          <p>Нужно не меньше <b>${passThreshold(total)}</b> (70%). Контрольная пока не засчитана.</p>
          <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">
            <button class="primary" id="againCp">Пройти заново</button>
            <button class="secondary" id="backFromCp">Вернуться к списку</button>
          </div>
        </div>`;
      $("againCp").onclick = () => {
        delete state.checkpointProgress[item.cpNum];
        saveSession();
        render();
      };
      $("backFromCp").onclick = () => goHome();
      return;
    }

    c.innerHTML = `
      <div class="note">
        <h3>Контрольная завершена!</h3>
        <p>Ваш балл: <b>${qs.correct} из ${total}</b></p>
        <p><b>Пройдена ✓</b></p>
        <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">
          <button class="secondary" id="againCp">Пройти заново</button>
          <button class="primary" id="backFromCp">Вернуться к списку</button>
        </div>
      </div>`;
    $("againCp").onclick = () => {
      delete state.checkpointProgress[item.cpNum];
      saveSession();
      render();
    };
    $("backFromCp").onclick = () => goHome();
    return;
  }

  renderQuizBlock(c, qs.questions, qs, "Завершить контрольную →", () => {
    const totalNow = qs.questions.length;
    const passed = qs.correct >= passThreshold(totalNow);
    qs.completed = true;
    qs.passed = passed;
    qs.total = totalNow;
    if (passed) {
      if (!state.doneCheckpoints.includes(item.cpNum)) {
        state.doneCheckpoints = [...state.doneCheckpoints, item.cpNum];
      }
      state.lastScore = `${qs.correct}/${totalNow}`;
      saveSession();
      goHome(`Контрольная ${item.cpNum} пройдена! Балл: ${qs.correct} из ${totalNow} ✓`);
    } else {
      saveSession();
      render();
    }
  });
}

/* ---------- Блок теста ---------- */
function renderQuizBlock(container, questions, qs, finishLabel, onFinish) {
  const display = getDisplayQuestions(qs, questions);
  const total = display.length;
  const q = display[qs.idx % total];
  const isLast = qs.idx + 1 >= total;
  const norm = s => String(s).replace(/[，。！？、\s]/g, "").trim();

  let body = "";
  if (q.type === "choice-hanzi" || q.type === "choice-ru") {
    body = `
      <div class="quiz-q">${q.prompt}</div>
      <div class="answers">${q.options.map((a, i) =>
        `<button class="answer" data-a="${i}">${a}</button>`
      ).join("")}</div>
      <div class="feedback" id="feedback"></div>
      <button class="primary" id="nextQ" style="display:none">${isLast ? finishLabel : "Следующий вопрос →"}</button>`;
  } else if (q.type === "write") {
    body = `
      <div class="quiz-q">${q.prompt}</div>
      <div class="sub">Подсказка: ${q.hint || ""}</div>
      <input class="translation-input" id="writeInput" placeholder="Введите китайское предложение...">
      <button class="primary" id="checkWrite">Проверить</button>
      <div class="feedback" id="feedback"></div>
      <button class="primary" id="nextQ" style="display:none">${isLast ? finishLabel : "Следующий вопрос →"}</button>`;
  } else if (q.type === "build") {
    body = `
      <div class="quiz-q">${q.prompt}</div>
      <div class="build-area">
        <div class="build-selected" id="buildSelected"></div>
        <div class="build-tiles" id="buildTiles"></div>
      </div>
      <div class="feedback" id="feedback"></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
        <button class="primary" id="checkBuild">Проверить</button>
        <button class="primary" id="nextQ" style="display:none">${isLast ? finishLabel : "Следующий вопрос →"}</button>
      </div>`;
  }

  container.innerHTML = `
    <div class="eyebrow">ТЕСТ · ВОПРОС ${qs.idx + 1} ИЗ ${total}</div>
    <div class="progress" style="margin:10px 0 16px"><i style="width:${((qs.idx + 1) / total) * 100}%"></i></div>
    ${body}
    <div class="sub" style="margin-top:12px">Правильных ответов: ${qs.correct}</div>`;

  const nextHandler = () => {
    if (isLast) {
      qs.completed = true;
      saveSession();
      onFinish();
    } else {
      qs.idx++;
      qs.answered = false;
      qs.selected = null;
      qs.buildTiles = null;
      qs.buildSelected = [];
      qs.buildQuestionIdx = -1;
      saveSession();
      render();
    }
  };

  if (q.type === "build") {
    if (!qs.buildTiles || qs.buildQuestionIdx !== qs.idx) {
      qs.buildQuestionIdx = qs.idx;
      qs.buildTiles = shuffle([...q.tiles]);
      qs.buildSelected = [];
      qs.answered = false;
      qs.selected = null;
      saveSession();
    }
    const selEl = $("buildSelected");
    const tilesEl = $("buildTiles");
    const checkBtn = $("checkBuild");
    const feedbackEl = $("feedback");
    const nextBtn = $("nextQ");

    const renderBuild = () => {
      selEl.innerHTML = qs.buildSelected.map(i => `<button class="build-tile selected" data-i="${i}">${qs.buildTiles[i]}</button>`).join("");
      tilesEl.innerHTML = qs.buildTiles.map((t,i) => qs.buildSelected.includes(i) ? "" : `<button class="build-tile" data-i="${i}">${t}</button>`).join("");
      selEl.querySelectorAll(".build-tile").forEach(b => b.onclick = () => {
        if (qs.answered) return;
        const i = +b.dataset.i;
        qs.buildSelected = qs.buildSelected.filter(x => x !== i);
        saveSession();
        renderBuild();
      });
      tilesEl.querySelectorAll(".build-tile").forEach(b => b.onclick = () => {
        if (qs.answered) return;
        const i = +b.dataset.i;
        if (qs.buildSelected.includes(i)) return;
        qs.buildSelected.push(i);
        saveSession();
        renderBuild();
      });
    };

    renderBuild();

    if (qs.answered) {
      selEl.querySelectorAll(".build-tile").forEach(b => b.disabled = true);
      tilesEl.querySelectorAll(".build-tile").forEach(b => b.disabled = true);
      checkBtn.style.display = "none";
      const constructed = qs.buildSelected.map(i => qs.buildTiles[i]).join("");
      const val = norm(constructed);
      const exp = norm(q.expected);
      let ok = val === exp;
      if (!ok && q.alt) ok = q.alt.some(a => norm(a) === val);
      feedbackEl.textContent = ok ? "Верно!" : "Не совсем. Правильный ответ: " + q.expected;
      nextBtn.style.display = "inline-block";
      nextBtn.onclick = nextHandler;
    } else {
      checkBtn.onclick = () => {
        if (qs.answered) return;
        const constructed = qs.buildSelected.map(i => qs.buildTiles[i]).join("");
        const val = norm(constructed);
        const exp = norm(q.expected);
        let ok = val === exp;
        if (!ok && q.alt) ok = q.alt.some(a => norm(a) === val);
        qs.answered = true;
        qs.selected = ok ? 1 : 0;
        if (ok) qs.correct++;
        saveSession();
        selEl.querySelectorAll(".build-tile").forEach(b => b.disabled = true);
        tilesEl.querySelectorAll(".build-tile").forEach(b => b.disabled = true);
        checkBtn.style.display = "none";
        feedbackEl.textContent = ok ? "Верно!" : "Не совсем. Правильный ответ: " + q.expected;
        nextBtn.style.display = "inline-block";
        nextBtn.onclick = nextHandler;
      };
    }
    return;
  }

  const qChoice = q.type === "choice-hanzi" || q.type === "choice-ru";

  if (qs.answered) {
    if (qChoice) {
      document.querySelectorAll("[data-a]").forEach(x => x.disabled = true);
      if (qs.selected !== null) {
        const sel = document.querySelectorAll("[data-a]")[qs.selected];
        if (sel) sel.classList.add(qs.selected === q.answer ? "correct" : "wrong");
      }
      document.querySelectorAll("[data-a]")[q.answer].classList.add("correct");
      $("feedback").textContent = qs.selected === q.answer ? "Верно!" : "Не совсем. Правильный ответ подсвечен зелёным.";
    } else {
      $("writeInput").disabled = true;
      $("checkWrite").style.display = "none";
      const val = norm($("writeInput").value);
      const exp = norm(q.expected);
      let ok = val === exp;
      if (!ok && q.alt) ok = q.alt.some(a => norm(a) === val);
      $("feedback").textContent = ok ? "Верно!" : "Не совсем. Ожидаемый ответ: " + q.expected;
    }
    $("nextQ").style.display = "inline-block";
    $("nextQ").onclick = nextHandler;
  }

  if (qChoice) {
    document.querySelectorAll("[data-a]").forEach(b => b.onclick = () => {
      if (qs.answered) return;
      qs.answered = true;
      qs.selected = +b.dataset.a;
      const ok = qs.selected === q.answer;
      if (ok) qs.correct++;
      saveSession();
      document.querySelectorAll("[data-a]").forEach(x => x.disabled = true);
      b.classList.add(ok ? "correct" : "wrong");
      if (!ok) document.querySelectorAll("[data-a]")[q.answer].classList.add("correct");
      $("feedback").textContent = ok ? "Верно!" : "Не совсем. Правильный ответ подсвечен зелёным.";
      $("nextQ").style.display = "inline-block";
      $("nextQ").onclick = nextHandler;
    });
  } else if (q.type === "write") {
    $("checkWrite").onclick = () => {
      if (qs.answered) return;
      const val = norm($("writeInput").value);
      const exp = norm(q.expected);
      let ok = val === exp;
      if (!ok && q.alt) ok = q.alt.some(a => norm(a) === val);
      qs.answered = true;
      qs.selected = ok ? 1 : 0;
      if (ok) qs.correct++;
      saveSession();
      $("writeInput").disabled = true;
      $("checkWrite").style.display = "none";
      $("feedback").textContent = ok ? "Верно!" : "Не совсем. Ожидаемый ответ: " + q.expected;
      $("nextQ").style.display = "inline-block";
      $("nextQ").onclick = nextHandler;
    };
  }
}

/* ---------- Главный рендер ---------- */
function render() {
  if (state.view === "home") {
    $("homeView").style.display = "block";
    $("itemView").style.display = "none";
    renderHome();
  } else {
    $("homeView").style.display = "none";
    $("itemView").style.display = "block";
    renderItem();
  }
}

$("backBtn").onclick = () => goHome();

const themeBtn = $("themeToggle");
if (themeBtn) themeBtn.onclick = () => toggleTheme();

$("resetBtn").onclick = () => {
  if (!confirm("Сбросить весь прогресс? Это действие нельзя отменить.")) return;
  state = defaultState();
  numQuiz = null;
  pinyinQuiz = null;
  dictQuery = "";
  dictLessonFilter = "all";
  writeSelectedIdx = 0;
  writeMode = "trace";
  $("modalRoot").innerHTML = "";
  saveSession();
  render();
};

applyTheme(getSavedTheme());
render();
