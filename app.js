(() => {
  'use strict';

  const STORAGE_KEY = 'toeic870_vocab_state_v1';
  const WORDS = window.TOEIC_WORDS || [];
  const DAYS = window.TOEIC_DAYS || [];

  // Persistent state
  let userState = loadState();

  // Ephemeral UI state
  let currentMode = 'list'; // 'list' | 'flashcard' | 'quiz'
  let selectedDay = 'all';
  let statusFilter = 'all';
  let posFilter = 'all';
  let searchQuery = '';
  let hideMeaning = false;
  let hideWord = false;

  // Flashcard state
  let fcDeck = [];
  let fcIndex = 0;
  let fcFlipped = false;
  let fcShuffled = false;

  // Quiz state
  let quizQuestions = [];
  let quizIdx = 0;
  let quizScore = 0;
  let quizAnswered = false;
  let quizWrongItems = [];

  // DOM References
  const el = {
    tabs: document.querySelectorAll('.mode-tab'),
    views: {
      list: document.getElementById('view-list'),
      flashcard: document.getElementById('view-flashcard'),
      quiz: document.getElementById('view-quiz')
    },
    controlsBar: document.getElementById('controls-bar'),
    hideToggles: document.getElementById('hide-toggles'),
    accentBtns: document.querySelectorAll('.accent-btn'),
    btnTheme: document.getElementById('btn-theme'),
    progressText: document.getElementById('progress-text'),
    progressFill: document.getElementById('progress-fill'),
    progressBarWrap: document.getElementById('progress-bar-wrap'),
    statMastered: document.getElementById('stat-mastered'),
    statBookmarked: document.getElementById('stat-bookmarked'),
    statWrong: document.getElementById('stat-wrong'),
    dayPills: document.getElementById('day-pills'),
    searchInput: document.getElementById('search-input'),
    statusFilter: document.getElementById('status-filter'),
    posFilter: document.getElementById('pos-filter'),
    btnHideMeaning: document.getElementById('btn-hide-meaning'),
    btnHideWord: document.getElementById('btn-hide-word'),
    listCountText: document.getElementById('list-count-text'),
    wordGrid: document.getElementById('word-grid'),
    emptyState: document.getElementById('empty-state'),
    btnClearFilters: document.getElementById('btn-clear-filters'),
    btnResetProgress: document.getElementById('btn-reset-progress'),

    // Flashcard
    fcCounter: document.getElementById('fc-counter'),
    fcShuffle: document.getElementById('fc-shuffle'),
    fcCard: document.getElementById('fc-card'),
    fcDayBadge: document.getElementById('fc-day-badge'),
    fcSpeakBtn: document.getElementById('fc-speak-btn'),
    fcBookmarkBtn: document.getElementById('fc-bookmark-btn'),
    fcPos: document.getElementById('fc-pos'),
    fcWord: document.getElementById('fc-word'),
    fcIpa: document.getElementById('fc-ipa'),
    fcCollocationFront: document.getElementById('fc-collocation-front'),
    fcWordSmall: document.getElementById('fc-word-small'),
    fcPosBack: document.getElementById('fc-pos-back'),
    fcMeaning: document.getElementById('fc-meaning'),
    fcCollocation: document.getElementById('fc-collocation'),
    fcSynonyms: document.getElementById('fc-synonyms'),
    fcExample: document.getElementById('fc-example'),
    fcTranslation: document.getElementById('fc-translation'),
    fcTip: document.getElementById('fc-tip'),
    fcPrev: document.getElementById('fc-prev'),
    fcNext: document.getElementById('fc-next'),
    fcUnknown: document.getElementById('fc-unknown'),
    fcKnown: document.getElementById('fc-known'),

    // Quiz
    quizSetup: document.getElementById('quiz-setup'),
    quizActive: document.getElementById('quiz-active'),
    quizResult: document.getElementById('quiz-result'),
    quizType: document.getElementById('quiz-type'),
    quizScope: document.getElementById('quiz-scope'),
    quizCount: document.getElementById('quiz-count'),
    btnStartQuiz: document.getElementById('btn-start-quiz'),
    quizProgressLabel: document.getElementById('quiz-progress-label'),
    quizTypeBadge: document.getElementById('quiz-type-badge'),
    quizScoreLive: document.getElementById('quiz-score-live'),
    quizProgressFill: document.getElementById('quiz-progress-fill'),
    quizQuestionBox: document.getElementById('quiz-question-box'),
    quizChoices: document.getElementById('quiz-choices'),
    quizFeedback: document.getElementById('quiz-feedback'),
    quizFeedbackTitle: document.getElementById('quiz-feedback-title'),
    quizFeedbackDetail: document.getElementById('quiz-feedback-detail'),
    btnQuizNext: document.getElementById('btn-quiz-next'),
    resultPercent: document.getElementById('result-percent'),
    resultFraction: document.getElementById('result-fraction'),
    resultHeadline: document.getElementById('result-headline'),
    resultWrongList: document.getElementById('result-wrong-list'),
    btnQuizRetry: document.getElementById('btn-quiz-retry'),
    btnQuizReviewWrong: document.getElementById('btn-quiz-review-wrong')
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          mastered: Array.isArray(parsed.mastered) ? parsed.mastered : [],
          bookmarked: Array.isArray(parsed.bookmarked) ? parsed.bookmarked : [],
          wrong: Array.isArray(parsed.wrong) ? parsed.wrong : [],
          accent: parsed.accent === 'en-GB' ? 'en-GB' : 'en-US',
          theme: parsed.theme === 'dark' ? 'dark' : 'light'
        };
      }
    } catch (_) {
      // fallback to default
    }
    return {
      mastered: [],
      bookmarked: [],
      wrong: [],
      accent: 'en-US',
      theme: 'light'
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userState));
    } catch (_) {
      // ignore quota errors
    }
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', userState.theme);
  }

  function applyAccentButtons() {
    el.accentBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.accent === userState.accent);
    });
  }

  function speak(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = userState.accent;
    utter.rate = 0.94;
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find((v) => v.lang === userState.accent) ||
                  voices.find((v) => v.lang.startsWith(userState.accent.slice(0, 2)));
    if (match) utter.voice = match;
    window.speechSynthesis.speak(utter);
  }

  function toggleSetItem(arr, id) {
    const idx = arr.indexOf(id);
    if (idx === -1) arr.push(id);
    else arr.splice(idx, 1);
  }

  function getFilteredWords() {
    const q = searchQuery.trim().toLowerCase();
    return WORDS.filter((w) => {
      if (selectedDay !== 'all' && w.day !== Number(selectedDay)) return false;
      if (posFilter !== 'all' && w.pos !== posFilter) return false;
      if (statusFilter === 'mastered' && !userState.mastered.includes(w.id)) return false;
      if (statusFilter === 'unmastered' && userState.mastered.includes(w.id)) return false;
      if (statusFilter === 'bookmarked' && !userState.bookmarked.includes(w.id)) return false;
      if (statusFilter === 'wrong' && !userState.wrong.includes(w.id)) return false;
      if (q) {
        const hay = `${w.word} ${w.meaning} ${w.collocation} ${w.synonyms} ${w.example}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function updateStats() {
    const total = WORDS.length;
    const masteredCount = userState.mastered.length;
    const pct = total ? Math.round((masteredCount / total) * 100) : 0;

    el.progressText.textContent = `${masteredCount} / ${total} 암기 (${pct}%)`;
    el.progressFill.style.width = `${pct}%`;
    el.progressBarWrap.setAttribute('aria-valuenow', String(pct));
    el.statMastered.textContent = String(masteredCount);
    el.statBookmarked.textContent = String(userState.bookmarked.length);
    el.statWrong.textContent = String(userState.wrong.length);
  }

  function renderDayPills() {
    const pills = [
      `<button class="day-pill ${selectedDay === 'all' ? 'active' : ''}" data-day="all" type="button">전체 (${WORDS.length})</button>`
    ];
    DAYS.forEach((d) => {
      const active = String(selectedDay) === String(d.day) ? 'active' : '';
      pills.push(
        `<button class="day-pill ${active}" data-day="${d.day}" type="button">Day ${d.day} · ${d.title}</button>`
      );
    });
    el.dayPills.innerHTML = pills.join('');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderWordList() {
    const list = getFilteredWords();
    el.listCountText.textContent = `표시 중인 단어 ${list.length}개`;

    if (list.length === 0) {
      el.wordGrid.innerHTML = '';
      el.emptyState.classList.remove('hidden');
      return;
    }

    el.emptyState.classList.add('hidden');
    el.wordGrid.innerHTML = list.map((w) => {
      const isMastered = userState.mastered.includes(w.id);
      const isBookmarked = userState.bookmarked.includes(w.id);
      const isWrong = userState.wrong.includes(w.id);

      return `
        <article class="word-card ${isMastered ? 'mastered' : ''}" data-id="${w.id}">
          <div class="card-header">
            <div class="card-word-block">
              <div class="card-badges">
                <span class="day-badge">Day ${w.day}</span>
                <span class="pos-tag">${escapeHtml(w.pos)}</span>
                ${isWrong ? '<span class="wrong-tag">오답</span>' : ''}
              </div>
              <h2 class="card-word ${hideWord ? 'masked' : ''}" title="${hideWord ? '클릭하여 단어 보기' : ''}">${escapeHtml(w.word)}</h2>
              <p class="card-ipa">${escapeHtml(w.ipa)}</p>
            </div>
            <div class="card-actions">
              <button class="icon-circle-btn" data-action="speak" data-word="${escapeHtml(w.word)}" type="button" aria-label="발음 듣기" title="발음 듣기">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
              </button>
              <button class="icon-circle-btn ${isBookmarked ? 'active-star' : ''}" data-action="bookmark" data-id="${w.id}" type="button" aria-label="즐겨찾기" title="즐겨찾기">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              </button>
              <button class="icon-circle-btn ${isMastered ? 'active-check' : ''}" data-action="master" data-id="${w.id}" type="button" aria-label="암기 완료 토글" title="암기 완료">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </button>
            </div>
          </div>

          <p class="card-meaning ${hideMeaning ? 'masked' : ''}" title="${hideMeaning ? '클릭하여 뜻 보기' : ''}">${escapeHtml(w.meaning)}</p>

          <div class="card-meta-box">
            <div class="meta-line">
              <span class="meta-key">콜로케이션</span>
              <span class="meta-val colloc">${escapeHtml(w.collocation)}</span>
            </div>
            <div class="meta-line">
              <span class="meta-key">패러프레이징</span>
              <span class="meta-val">${escapeHtml(w.synonyms)}</span>
            </div>
          </div>

          <div class="card-example">
            <p class="example-en">${escapeHtml(w.example)}</p>
            <p class="example-ko ${hideMeaning ? 'masked' : ''}">${escapeHtml(w.translation)}</p>
          </div>

          <div class="card-tip"><strong>870+ Tip:</strong> ${escapeHtml(w.tip)}</div>
        </article>
      `;
    }).join('');
  }

  // ==================== FLASHCARD MODE ====================
  function syncFlashcardDeck(resetIndex = true) {
    const filtered = getFilteredWords();
    fcDeck = filtered.slice();
    if (fcShuffled) {
      shuffleArray(fcDeck);
    }
    if (resetIndex || fcIndex >= fcDeck.length) {
      fcIndex = 0;
    }
    fcFlipped = false;
    renderFlashcard();
  }

  function renderFlashcard() {
    if (fcDeck.length === 0) {
      el.fcCounter.textContent = '0 / 0';
      el.fcWord.textContent = '표시할 단어가 없습니다';
      el.fcIpa.textContent = '필터를 조정해 주세요';
      el.fcPos.textContent = '-';
      el.fcDayBadge.textContent = 'Empty';
      el.fcCollocationFront.textContent = '';
      el.fcCard.classList.remove('flipped');
      return;
    }

    const w = fcDeck[fcIndex];
    const isBookmarked = userState.bookmarked.includes(w.id);

    el.fcCounter.textContent = `${fcIndex + 1} / ${fcDeck.length}`;
    el.fcDayBadge.textContent = `Day ${w.day}`;
    el.fcPos.textContent = w.pos;
    el.fcWord.textContent = w.word;
    el.fcIpa.textContent = w.ipa;
    el.fcCollocationFront.textContent = w.collocation;

    el.fcWordSmall.textContent = w.word;
    el.fcPosBack.textContent = w.pos;
    el.fcMeaning.textContent = w.meaning;
    el.fcCollocation.textContent = w.collocation;
    el.fcSynonyms.textContent = w.synonyms;
    el.fcExample.textContent = w.example;
    el.fcTranslation.textContent = w.translation;
    el.fcTip.textContent = w.tip;

    el.fcBookmarkBtn.classList.toggle('active-star', isBookmarked);
    el.fcBookmarkBtn.querySelector('svg').setAttribute('fill', isBookmarked ? 'currentColor' : 'none');
    el.fcCard.classList.toggle('flipped', fcFlipped);
  }

  function moveFlashcard(delta) {
    if (fcDeck.length === 0) return;
    fcIndex = (fcIndex + delta + fcDeck.length) % fcDeck.length;
    fcFlipped = false;
    renderFlashcard();
  }

  function judgeFlashcard(known) {
    if (fcDeck.length === 0) return;
    const w = fcDeck[fcIndex];
    if (known) {
      if (!userState.mastered.includes(w.id)) userState.mastered.push(w.id);
      const wIdx = userState.wrong.indexOf(w.id);
      if (wIdx !== -1) userState.wrong.splice(wIdx, 1);
    } else {
      const mIdx = userState.mastered.indexOf(w.id);
      if (mIdx !== -1) userState.mastered.splice(mIdx, 1);
      if (!userState.wrong.includes(w.id)) userState.wrong.push(w.id);
    }
    saveState();
    updateStats();
    moveFlashcard(1);
  }

  // ==================== QUIZ MODE ====================
  function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function makePart5Sentence(wordObj) {
    const escaped = wordObj.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escaped}[a-z]*\\b`, 'i');
    if (regex.test(wordObj.example)) {
      return wordObj.example.replace(regex, '<span class="quiz-blank">______</span>');
    }
    // Fallback for phrasal verbs or inflected forms
    const firstToken = wordObj.word.split(' ')[0].slice(0, 5);
    const looseRegex = new RegExp(`\\b${firstToken}[a-z]*\\b`, 'i');
    if (looseRegex.test(wordObj.example)) {
      return wordObj.example.replace(looseRegex, '<span class="quiz-blank">______</span>');
    }
    return `${escapeHtml(wordObj.example)} <span class="quiz-blank">______</span>`;
  }

  function startQuiz() {
    const scope = el.quizScope.value;
    const typePref = el.quizType.value;
    const count = Number(el.quizCount.value);

    let pool = WORDS.slice();
    if (scope === 'unmastered') {
      pool = pool.filter((w) => !userState.mastered.includes(w.id));
    } else if (scope === 'wrong') {
      pool = pool.filter((w) => userState.wrong.includes(w.id));
    } else if (scope !== 'all') {
      pool = pool.filter((w) => w.day === Number(scope));
    }

    if (pool.length < 4) {
      alert('선택한 범위에 4개 이상의 단어가 필요합니다. 범위를 넓혀서 다시 시도해 주세요.');
      return;
    }

    shuffleArray(pool);
    const picked = pool.slice(0, Math.min(count, pool.length));

    quizQuestions = picked.map((target, index) => {
      const qType = typePref === 'mixed' ? (index % 2 === 0 ? 'meaning' : 'part5') : typePref;
      // Prefer distractors with the same part of speech for realistic TOEIC challenge
      let samePos = WORDS.filter((w) => w.id !== target.id && w.pos === target.pos);
      if (samePos.length < 3) {
        samePos = WORDS.filter((w) => w.id !== target.id);
      }
      shuffleArray(samePos);
      const distractors = samePos.slice(0, 3);
      const options = shuffleArray([target, ...distractors]);
      return { target, qType, options };
    });

    quizIdx = 0;
    quizScore = 0;
    quizWrongItems = [];
    quizAnswered = false;

    el.quizSetup.classList.add('hidden');
    el.quizResult.classList.add('hidden');
    el.quizActive.classList.remove('hidden');
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const q = quizQuestions[quizIdx];
    const total = quizQuestions.length;
    quizAnswered = false;

    el.quizProgressLabel.textContent = `${quizIdx + 1} / ${total}`;
    el.quizTypeBadge.textContent = q.qType === 'part5' ? 'Part 5 문맥 빈칸 추론' : '영단어 → 뜻 맞추기';
    el.quizScoreLive.textContent = `정답 ${quizScore}`;
    el.quizProgressFill.style.width = `${Math.round(((quizIdx + 1) / total) * 100)}%`;
    el.quizFeedback.classList.add('hidden');

    if (q.qType === 'part5') {
      el.quizQuestionBox.innerHTML = `
        <p class="quiz-sentence">${makePart5Sentence(q.target)}</p>
        <p class="quiz-prompt-sub">문맥에 가장 알맞은 어휘를 고르세요. (${escapeHtml(q.target.pos)})</p>
      `;
    } else {
      el.quizQuestionBox.innerHTML = `
        <h3 class="quiz-prompt-word">${escapeHtml(q.target.word)}</h3>
        <p class="quiz-prompt-sub">${escapeHtml(q.target.pos)} · ${escapeHtml(q.target.ipa)} · 콜로케이션: ${escapeHtml(q.target.collocation)}</p>
      `;
    }

    const letters = ['A', 'B', 'C', 'D'];
    el.quizChoices.innerHTML = q.options.map((opt, idx) => {
      const label = q.qType === 'part5' ? opt.word : opt.meaning;
      return `
        <button class="quiz-choice-btn" data-opt-id="${opt.id}" type="button">
          <span class="choice-letter">${letters[idx]}</span>
          <span>${escapeHtml(label)}</span>
        </button>
      `;
    }).join('');
  }

  function handleQuizAnswer(chosenId) {
    if (quizAnswered) return;
    quizAnswered = true;

    const q = quizQuestions[quizIdx];
    const isCorrect = Number(chosenId) === q.target.id;

    el.quizChoices.querySelectorAll('.quiz-choice-btn').forEach((btn) => {
      btn.disabled = true;
      const optId = Number(btn.dataset.optId);
      if (optId === q.target.id) btn.classList.add('correct');
      else if (optId === Number(chosenId)) btn.classList.add('wrong');
    });

    if (isCorrect) {
      quizScore += 1;
      el.quizScoreLive.textContent = `정답 ${quizScore}`;
      el.quizFeedbackTitle.textContent = '정답입니다!';
      el.quizFeedbackTitle.style.color = 'var(--green)';
      const wIdx = userState.wrong.indexOf(q.target.id);
      if (wIdx !== -1) userState.wrong.splice(wIdx, 1);
    } else {
      quizWrongItems.push(q.target);
      if (!userState.wrong.includes(q.target.id)) {
        userState.wrong.push(q.target.id);
      }
      el.quizFeedbackTitle.textContent = `오답입니다. 정답은 "${q.target.word}" (${q.target.meaning})`;
      el.quizFeedbackTitle.style.color = 'var(--red)';
    }

    el.quizFeedbackDetail.innerHTML = `
      <strong>예문:</strong> ${escapeHtml(q.target.example)}<br/>
      ${escapeHtml(q.target.translation)}<br/>
      <strong>870+ Tip:</strong> ${escapeHtml(q.target.tip)}
    `;

    el.btnQuizNext.textContent = quizIdx + 1 >= quizQuestions.length ? '결과 보기 →' : '다음 문제 →';
    el.quizFeedback.classList.remove('hidden');

    saveState();
    updateStats();
  }

  function showQuizResult() {
    const total = quizQuestions.length;
    const pct = Math.round((quizScore / total) * 100);

    el.quizActive.classList.add('hidden');
    el.quizResult.classList.remove('hidden');
    el.resultPercent.textContent = `${pct}%`;
    el.resultFraction.textContent = `${quizScore} / ${total} 정답`;

    if (pct >= 90) {
      el.resultHeadline.textContent = '완벽합니다! 토익 870+ 어휘 감각이 탄탄합니다.';
    } else if (pct >= 70) {
      el.resultHeadline.textContent = '잘하셨습니다! 틀린 어휘만 오답 노트에서 복습해 보세요.';
    } else {
      el.resultHeadline.textContent = '플래시카드로 핵심 콜로케이션을 한 번 더 익혀 보세요.';
    }

    if (quizWrongItems.length > 0) {
      el.resultWrongList.innerHTML = quizWrongItems.map((w) => `
        <div class="result-wrong-item">
          <strong>${escapeHtml(w.word)} <span class="pos-tag">${escapeHtml(w.pos)}</span></strong>
          <span>${escapeHtml(w.meaning)}</span>
        </div>
      `).join('');
      el.btnQuizReviewWrong.classList.remove('hidden');
    } else {
      el.resultWrongList.innerHTML = '<p style="text-align:center;color:var(--text-muted);margin:0;">오답이 없습니다!</p>';
      el.btnQuizReviewWrong.classList.add('hidden');
    }
  }

  // ==================== MODE SWITCHING ====================
  function switchMode(mode) {
    currentMode = mode;
    el.tabs.forEach((tab) => {
      const active = tab.dataset.mode === mode;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    Object.entries(el.views).forEach(([key, section]) => {
      section.classList.toggle('active', key === mode);
    });

    el.controlsBar.classList.toggle('hidden', mode === 'quiz');
    el.hideToggles.classList.toggle('hidden', mode !== 'list');

    if (mode === 'list') {
      renderWordList();
    } else if (mode === 'flashcard') {
      syncFlashcardDeck(false);
    }
  }

  // ==================== EVENT LISTENERS ====================
  function bindEvents() {
    el.tabs.forEach((tab) => {
      tab.addEventListener('click', () => switchMode(tab.dataset.mode));
    });

    el.accentBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        userState.accent = btn.dataset.accent;
        saveState();
        applyAccentButtons();
      });
    });

    el.btnTheme.addEventListener('click', () => {
      userState.theme = userState.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
    });

    el.dayPills.addEventListener('click', (e) => {
      const btn = e.target.closest('.day-pill');
      if (!btn) return;
      selectedDay = btn.dataset.day;
      renderDayPills();
      if (currentMode === 'list') renderWordList();
      else if (currentMode === 'flashcard') syncFlashcardDeck(true);
    });

    el.searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      if (currentMode === 'list') renderWordList();
      else if (currentMode === 'flashcard') syncFlashcardDeck(true);
    });

    el.statusFilter.addEventListener('change', (e) => {
      statusFilter = e.target.value;
      if (currentMode === 'list') renderWordList();
      else if (currentMode === 'flashcard') syncFlashcardDeck(true);
    });

    el.posFilter.addEventListener('change', (e) => {
      posFilter = e.target.value;
      if (currentMode === 'list') renderWordList();
      else if (currentMode === 'flashcard') syncFlashcardDeck(true);
    });

    el.btnHideMeaning.addEventListener('click', () => {
      hideMeaning = !hideMeaning;
      el.btnHideMeaning.classList.toggle('active', hideMeaning);
      el.btnHideMeaning.setAttribute('aria-pressed', String(hideMeaning));
      renderWordList();
    });

    el.btnHideWord.addEventListener('click', () => {
      hideWord = !hideWord;
      el.btnHideWord.classList.toggle('active', hideWord);
      el.btnHideWord.setAttribute('aria-pressed', String(hideWord));
      renderWordList();
    });

    el.btnClearFilters.addEventListener('click', () => {
      selectedDay = 'all';
      statusFilter = 'all';
      posFilter = 'all';
      searchQuery = '';
      el.searchInput.value = '';
      el.statusFilter.value = 'all';
      el.posFilter.value = 'all';
      renderDayPills();
      renderWordList();
    });

    el.btnResetProgress.addEventListener('click', () => {
      if (!confirm('암기 완료, 즐겨찾기, 오답 노트 기록을 모두 초기화할까요?')) return;
      userState.mastered = [];
      userState.bookmarked = [];
      userState.wrong = [];
      saveState();
      updateStats();
      renderWordList();
    });

    // Word grid delegation
    el.wordGrid.addEventListener('click', (e) => {
      const masked = e.target.closest('.masked');
      if (masked) {
        masked.classList.toggle('revealed');
        return;
      }

      const btn = e.target.closest('button[data-action]');
      if (!btn) return;

      const action = btn.dataset.action;
      if (action === 'speak') {
        speak(btn.dataset.word);
        return;
      }

      const id = Number(btn.dataset.id);
      if (action === 'bookmark') {
        toggleSetItem(userState.bookmarked, id);
      } else if (action === 'master') {
        toggleSetItem(userState.mastered, id);
      }
      saveState();
      updateStats();
      renderWordList();
    });

    // Flashcard interactions
    el.fcCard.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      if (fcDeck.length === 0) return;
      fcFlipped = !fcFlipped;
      el.fcCard.classList.toggle('flipped', fcFlipped);
    });

    el.fcSpeakBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (fcDeck[fcIndex]) speak(fcDeck[fcIndex].word);
    });

    el.fcBookmarkBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!fcDeck[fcIndex]) return;
      toggleSetItem(userState.bookmarked, fcDeck[fcIndex].id);
      saveState();
      updateStats();
      renderFlashcard();
    });

    el.fcShuffle.addEventListener('click', () => {
      fcShuffled = !fcShuffled;
      el.fcShuffle.classList.toggle('active', fcShuffled);
      syncFlashcardDeck(true);
    });

    el.fcPrev.addEventListener('click', () => moveFlashcard(-1));
    el.fcNext.addEventListener('click', () => moveFlashcard(1));
    el.fcUnknown.addEventListener('click', () => judgeFlashcard(false));
    el.fcKnown.addEventListener('click', () => judgeFlashcard(true));

    // Keyboard shortcuts for flashcard mode
    document.addEventListener('keydown', (e) => {
      if (currentMode !== 'flashcard') return;
      if (document.activeElement && ['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

      if (e.code === 'Space') {
        e.preventDefault();
        if (fcDeck.length > 0) {
          fcFlipped = !fcFlipped;
          el.fcCard.classList.toggle('flipped', fcFlipped);
        }
      } else if (e.key === 'ArrowRight') {
        moveFlashcard(1);
      } else if (e.key === 'ArrowLeft') {
        moveFlashcard(-1);
      } else if (e.key === '1') {
        judgeFlashcard(false);
      } else if (e.key === '2') {
        judgeFlashcard(true);
      } else if (e.key.toLowerCase() === 's') {
        if (fcDeck[fcIndex]) speak(fcDeck[fcIndex].word);
      }
    });

    // Quiz events
    el.btnStartQuiz.addEventListener('click', startQuiz);
    el.quizChoices.addEventListener('click', (e) => {
      const btn = e.target.closest('.quiz-choice-btn');
      if (!btn || btn.disabled) return;
      handleQuizAnswer(btn.dataset.optId);
    });
    el.btnQuizNext.addEventListener('click', () => {
      if (quizIdx + 1 >= quizQuestions.length) {
        showQuizResult();
      } else {
        quizIdx += 1;
        renderQuizQuestion();
      }
    });
    el.btnQuizRetry.addEventListener('click', () => {
      el.quizResult.classList.add('hidden');
      el.quizSetup.classList.remove('hidden');
    });
    el.btnQuizReviewWrong.addEventListener('click', () => {
      selectedDay = 'all';
      statusFilter = 'wrong';
      el.statusFilter.value = 'wrong';
      renderDayPills();
      switchMode('list');
    });
  }

  function init() {
    applyTheme();
    applyAccentButtons();
    renderDayPills();
    updateStats();
    renderWordList();
    bindEvents();
  }

  init();
})();
