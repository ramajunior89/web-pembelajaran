(() => {
  "use strict";

  const DATA = window.MATA4101_DATA;
  const STORAGE_KEY = "mata4101_quiz_state_v1";
  const LETTERS = ["A", "B", "C", "D"];

  const defaultPersisted = () => ({
    theme: "light",
    questionStats: {}, // { [id]: { attempts, correct, lastCorrect } }
    moduleBest: {}, // { [moduleId]: number }
    wrongIds: [],
    bookmarks: [],
    prefs: {
      mode: "instant",
      shuffleQuestions: false,
      shuffleOptions: true
    }
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultPersisted();
      const parsed = JSON.parse(raw);
      const base = defaultPersisted();
      return {
        theme: parsed.theme === "dark" ? "dark" : "light",
        questionStats: parsed.questionStats || {},
        moduleBest: parsed.moduleBest || {},
        wrongIds: Array.isArray(parsed.wrongIds) ? parsed.wrongIds : [],
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
        prefs: {
          mode: parsed.prefs?.mode === "eval" ? "eval" : "instant",
          shuffleQuestions: Boolean(parsed.prefs?.shuffleQuestions),
          shuffleOptions: parsed.prefs?.shuffleOptions !== false
        }
      };
    } catch {
      return defaultPersisted();
    }
  }

  let persisted = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  // Runtime UI & Quiz Session State
  const ui = {
    activeView: "dashboard",
    filter: "all",
    search: "",
    summaryModuleId: null,
    toastTimer: null,
    resetConfirmUntil: 0,
    exitConfirmUntil: 0
  };

  let session = null; // Active quiz session
  let lastResult = null; // Finished quiz result snapshot

  // ==================== DOM REFERENCES ====================
  const $ = (id) => document.getElementById(id);

  const views = {
    dashboard: $("view-dashboard"),
    quiz: $("view-quiz"),
    result: $("view-result")
  };

  // ==================== UTILITIES ====================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatMathHTML(text) {
    let safe = escapeHtml(text);
    // Render explicit exponent notation like 2^(|A|·|B|) or 2^k or 2^ℵ₀ cleanly
    safe = safe.replace(/\^\(([^)]+)\)/g, "<sup>($1)</sup>");
    safe = safe.replace(/\^([a-zA-Z0-9ℵ₀]+)/g, "<sup>$1</sup>");
    return safe;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showToast(msg) {
    const toast = $("toast");
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(ui.toastTimer);
    ui.toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  }

  function formatDuration(seconds) {
    const s = Math.max(0, Math.floor(seconds));
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function getModuleById(id) {
    return DATA.modules.find((m) => m.id === id);
  }

  function getGradeInfo(percent) {
    if (percent >= 90) {
      return {
        label: "Baik Sekali (≥90%)",
        pillClass: "pill-success",
        ringClass: "passed",
        advice:
          "Penguasaan sangat baik! Anda siap melanjutkan ke modul berikutnya atau mencoba simulasi campuran."
      };
    }
    if (percent >= 80) {
      return {
        label: "Baik • Lulus UT (80–89%)",
        pillClass: "pill-success",
        ringClass: "passed",
        advice:
          "Memenuhi standar kelulusan Tes Formatif UT (≥80%). Tinjau kembali soal yang keliru untuk penguasaan penuh."
      };
    }
    if (percent >= 70) {
      return {
        label: "Cukup (70–79%)",
        pillClass: "pill-warn",
        ringClass: "retry",
        advice:
          "Mendekati target kelulusan UT (80%). Pelajari pembahasan pada butir yang salah lalu ulangi tes."
      };
    }
    return {
      label: "Perlu Mengulang (<70%)",
      pillClass: "pill-danger",
      ringClass: "retry",
      advice:
        "Disarankan membaca Ringkasan Konsep KB pada modul terkait, lalu ulangi latihan pada soal-soal yang masih salah."
    };
  }

  // ==================== THEME ====================
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", persisted.theme);
    $("theme-icon").textContent = persisted.theme === "dark" ? "☀" : "☾";
  }

  function toggleTheme() {
    persisted.theme = persisted.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  }

  // ==================== VIEW ROUTING ====================
  function switchView(name) {
    ui.activeView = name;
    Object.entries(views).forEach(([key, el]) => {
      el.classList.toggle("active", key === name);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== STATS & DASHBOARD RENDERING ====================
  function getModuleProgress(moduleId) {
    const modQuestions = DATA.questions.filter((q) => q.moduleId === moduleId);
    const attempted = modQuestions.filter((q) => persisted.questionStats[q.id]?.attempts > 0).length;
    const mastered = modQuestions.filter((q) => persisted.questionStats[q.id]?.lastCorrect === true).length;
    const liveAcc = modQuestions.length ? Math.round((mastered / modQuestions.length) * 100) : 0;
    const best = persisted.moduleBest[moduleId];
    const displayScore = typeof best === "number" ? Math.max(best, liveAcc) : attempted > 0 ? liveAcc : null;
    const passed = displayScore !== null && displayScore >= DATA.course.passingThreshold;
    return { total: modQuestions.length, attempted, mastered, displayScore, passed };
  }

  function renderTopStats() {
    const totalQ = DATA.questions.length;
    let attemptedCount = 0;
    let masteredCount = 0;
    let totalAttempts = 0;
    let totalCorrect = 0;

    DATA.questions.forEach((q) => {
      const st = persisted.questionStats[q.id];
      if (st && st.attempts > 0) {
        attemptedCount++;
        totalAttempts += st.attempts;
        totalCorrect += st.correct;
        if (st.lastCorrect) masteredCount++;
      }
    });

    const avgAccuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
    const passedModules = DATA.modules.filter((m) => getModuleProgress(m.id).passed).length;

    $("stat-mastered").textContent = `${masteredCount} / ${totalQ}`;
    $("stat-attempted").textContent = `${attemptedCount} soal pernah dijawab`;
    $("stat-accuracy").textContent = `${avgAccuracy}%`;
    $("stat-passed").textContent = `${passedModules} / ${DATA.modules.length}`;

    $("wrong-count-badge").textContent = persisted.wrongIds.length;
    $("bookmark-count-badge").textContent = persisted.bookmarks.length;
  }

  function renderPrefsBar() {
    $("mode-instant-btn").classList.toggle("active", persisted.prefs.mode === "instant");
    $("mode-eval-btn").classList.toggle("active", persisted.prefs.mode === "eval");
    $("chk-shuffle-questions").checked = persisted.prefs.shuffleQuestions;
    $("chk-shuffle-options").checked = persisted.prefs.shuffleOptions;
  }

  function renderModules() {
    const grid = $("module-grid");
    const term = ui.search.trim().toLowerCase();

    const filtered = DATA.modules.filter((mod) => {
      const prog = getModuleProgress(mod.id);
      if (ui.filter === "unstarted" && prog.attempted > 0) return false;
      if (ui.filter === "review" && (prog.attempted === 0 || prog.passed)) return false;
      if (ui.filter === "passed" && !prog.passed) return false;

      if (term) {
        const modText = [
          mod.code,
          mod.title,
          mod.tag,
          mod.summary,
          ...mod.kbs.map((k) => `${k.title} ${k.concepts.join(" ")}`),
          ...DATA.questions
            .filter((q) => q.moduleId === mod.id)
            .map((q) => `${q.question} ${q.concept}`)
        ]
          .join(" ")
          .toLowerCase();
        if (!modText.includes(term)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p>Tidak ada modul yang sesuai dengan pencarian atau filter saat ini.</p>
          <button type="button" class="btn btn-outline btn-sm" id="btn-clear-filters">Tampilkan Semua Modul</button>
        </div>
      `;
      const clearBtn = $("btn-clear-filters");
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          ui.search = "";
          ui.filter = "all";
          $("input-search").value = "";
          document.querySelectorAll("[data-filter]").forEach((c) => {
            c.classList.toggle("active", c.dataset.filter === "all");
          });
          renderModules();
        });
      }
      return;
    }

    grid.innerHTML = filtered
      .map((mod) => {
        const prog = getModuleProgress(mod.id);
        let statusPill = `<span class="pill pill-neutral">Belum Dicoba</span>`;
        if (prog.passed) {
          statusPill = `<span class="pill pill-success">✓ Lulus • ${prog.displayScore}%</span>`;
        } else if (prog.attempted > 0) {
          statusPill = `<span class="pill pill-warn">Skor ${prog.displayScore}%</span>`;
        }

        const kbButtonsHtml = mod.kbs
          .map((kb) => {
            const kbCount = DATA.questions.filter(
              (q) => q.moduleId === mod.id && q.kb === kb.number
            ).length;
            return `
              <button type="button" class="kb-btn" data-start-kb="${mod.id}:${kb.number}" title="Latih KB ${kb.number}: ${escapeHtml(kb.title)}">
                <span class="kb-btn-title"><strong>KB ${kb.number}:</strong> ${escapeHtml(kb.title)}</span>
                <span class="kb-btn-count">${kbCount} soal →</span>
              </button>
            `;
          })
          .join("");

        const progressPct = Math.round((prog.mastered / prog.total) * 100);

        return `
          <article class="module-card">
            <div>
              <div class="mod-head">
                <span class="mod-num">${escapeHtml(mod.code)} • ${escapeHtml(mod.tag)}</span>
                ${statusPill}
              </div>
              <h3 class="mod-title">${escapeHtml(mod.title)}</h3>
              <p class="mod-summary">${escapeHtml(mod.summary)}</p>

              <div class="mod-progress-wrap">
                <div class="mod-progress-meta">
                  <span>Penguasaan: ${prog.mastered}/${prog.total} soal</span>
                  <span>${progressPct}%</span>
                </div>
                <div class="progress-track">
                  <div class="progress-fill ${prog.passed ? "passed" : ""}" style="width: ${progressPct}%"></div>
                </div>
              </div>

              <div class="kb-list">
                ${kbButtonsHtml}
              </div>
            </div>

            <div class="mod-actions">
              <button type="button" class="btn btn-primary btn-sm" data-start-mod="${mod.id}">
                ${prog.attempted > 0 ? "Ulangi Tes Formatif" : "Mulai Tes Formatif"} (${prog.total})
              </button>
              <button type="button" class="btn btn-outline btn-sm" data-open-summary="${mod.id}">
                Ringkasan
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderDashboard() {
    renderTopStats();
    renderPrefsBar();
    renderModules();
  }

  // ==================== QUIZ ENGINE ====================
  function prepareQuestionItem(q, shuffleOptions) {
    if (!shuffleOptions) {
      return {
        raw: q,
        options: q.options.slice(),
        correctIndex: q.answer
      };
    }
    const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
    const shuffled = shuffleArray(indexed);
    return {
      raw: q,
      options: shuffled.map((o) => o.text),
      correctIndex: shuffled.findIndex((o) => o.isCorrect)
    };
  }

  function startQuizSession({
    title,
    questions,
    mode = persisted.prefs.mode,
    shuffleQuestions = persisted.prefs.shuffleQuestions,
    shuffleOptions = persisted.prefs.shuffleOptions,
    timerMinutes = 0,
    moduleScopeId = null,
    isFullModuleTest = false,
    retryConfig = null
  }) {
    if (!questions || questions.length === 0) {
      showToast("Tidak ada soal yang tersedia untuk pilihan ini.");
      return;
    }

    stopSessionTimer();

    const ordered = shuffleQuestions ? shuffleArray(questions) : questions.slice();
    const items = ordered.map((q) => prepareQuestionItem(q, shuffleOptions));

    session = {
      title,
      mode,
      items,
      answers: new Array(items.length).fill(null),
      currentIndex: 0,
      startedAt: Date.now(),
      timerSecondsLeft: timerMinutes > 0 ? timerMinutes * 60 : null,
      timerHandle: null,
      moduleScopeId,
      isFullModuleTest,
      retryConfig: retryConfig || {
        title,
        questionIds: questions.map((q) => q.id),
        mode,
        timerMinutes,
        moduleScopeId,
        isFullModuleTest
      }
    };

    ui.exitConfirmUntil = 0;
    $("btn-exit-quiz").textContent = "← Beranda";

    $("quiz-session-title").textContent = title;
    $("quiz-mode-badge").textContent =
      mode === "instant" ? "Mode Koreksi Instan" : "Mode Evaluasi (Nilai di Akhir)";
    $("live-score-row").style.display = mode === "instant" ? "flex" : "none";

    if (session.timerSecondsLeft !== null) {
      $("quiz-timer-badge").hidden = false;
      $("quiz-timer-badge").textContent = `⏱ ${formatDuration(session.timerSecondsLeft)}`;
      session.timerHandle = setInterval(() => {
        if (!session) return;
        session.timerSecondsLeft--;
        $("quiz-timer-badge").textContent = `⏱ ${formatDuration(session.timerSecondsLeft)}`;
        if (session.timerSecondsLeft <= 0) {
          stopSessionTimer();
          showToast("Waktu habis! Jawaban Anda otomatis dikumpulkan.");
          finishQuizSession();
        }
      }, 1000);
    } else {
      $("quiz-timer-badge").hidden = true;
    }

    switchView("quiz");
    renderQuizState();
  }

  function stopSessionTimer() {
    if (session && session.timerHandle) {
      clearInterval(session.timerHandle);
      session.timerHandle = null;
    }
  }

  function startModuleQuiz(moduleId, kbNumber = null) {
    const mod = getModuleById(moduleId);
    if (!mod) return;
    const qs = DATA.questions.filter(
      (q) => q.moduleId === moduleId && (kbNumber === null || q.kb === kbNumber)
    );
    const title = kbNumber
      ? `${mod.code} (KB ${kbNumber}): ${mod.title}`
      : `${mod.code}: ${mod.title}`;
    startQuizSession({
      title,
      questions: qs,
      moduleScopeId: moduleId,
      isFullModuleTest: kbNumber === null
    });
  }

  function recordQuestionAnswer(questionId, isCorrect) {
    const prev = persisted.questionStats[questionId] || {
      attempts: 0,
      correct: 0,
      lastCorrect: false
    };
    persisted.questionStats[questionId] = {
      attempts: prev.attempts + 1,
      correct: prev.correct + (isCorrect ? 1 : 0),
      lastCorrect: isCorrect
    };

    if (isCorrect) {
      persisted.wrongIds = persisted.wrongIds.filter((id) => id !== questionId);
    } else if (!persisted.wrongIds.includes(questionId)) {
      persisted.wrongIds.push(questionId);
    }
    saveState();
    renderTopStats();
  }

  function selectOption(optIndex) {
    if (!session) return;
    const idx = session.currentIndex;
    const item = session.items[idx];

    if (session.mode === "instant" && session.answers[idx] !== null) {
      return; // Locked once answered in instant mode
    }

    session.answers[idx] = optIndex;
    if (session.mode === "instant") {
      recordQuestionAnswer(item.raw.id, optIndex === item.correctIndex);
    }
    renderQuizState();
  }

  function toggleBookmark(questionId) {
    const exists = persisted.bookmarks.includes(questionId);
    if (exists) {
      persisted.bookmarks = persisted.bookmarks.filter((id) => id !== questionId);
      showToast("Tanda soal dihapus.");
    } else {
      persisted.bookmarks.push(questionId);
      showToast("Soal ditandai untuk latihan ulang.");
    }
    saveState();
    renderTopStats();
    if (session) renderQuizState();
  }

  function renderQuizState() {
    if (!session) return;

    const idx = session.currentIndex;
    const total = session.items.length;
    const item = session.items[idx];
    const q = item.raw;
    const chosen = session.answers[idx];
    const mod = getModuleById(q.moduleId);
    const isInstantAnswered = session.mode === "instant" && chosen !== null;

    $("q-counter").textContent = `Soal ${idx + 1} dari ${total}`;
    $("q-module-pill").textContent = `${mod ? mod.code : "Modul"} • KB ${q.kb}`;
    $("q-diff-pill").textContent = q.difficulty;

    const isBookmarked = persisted.bookmarks.includes(q.id);
    $("btn-toggle-bookmark").classList.toggle("active", isBookmarked);
    $("bookmark-star").textContent = isBookmarked ? "★" : "☆";
    $("bookmark-label").textContent = isBookmarked ? "Ditandai" : "Tandai";

    $("question-stem").innerHTML = formatMathHTML(q.question);

    const optionsHtml = item.options
      .map((optText, optIdx) => {
        let cls = "option-btn";
        let statusIcon = "";

        if (isInstantAnswered) {
          if (optIdx === item.correctIndex) {
            cls += " correct";
            statusIcon = "✓";
          } else if (optIdx === chosen) {
            cls += " wrong";
            statusIcon = "✕";
          }
        } else if (chosen === optIdx) {
          cls += " selected";
        }

        return `
          <button
            type="button"
            class="${cls}"
            data-opt-idx="${optIdx}"
            role="radio"
            aria-checked="${chosen === optIdx ? "true" : "false"}"
            ${isInstantAnswered ? "disabled" : ""}
          >
            <span class="option-letter">${LETTERS[optIdx]}</span>
            <span class="option-text">${formatMathHTML(optText)}</span>
            <span class="option-status-icon" aria-hidden="true">${statusIcon}</span>
          </button>
        `;
      })
      .join("");
    $("options-list").innerHTML = optionsHtml;

    // Feedback Box in Instant Mode
    const feedbackPanel = $("feedback-panel");
    if (isInstantAnswered) {
      const isRight = chosen === item.correctIndex;
      const banner = $("feedback-banner");
      banner.className = `feedback-banner ${isRight ? "is-correct" : "is-wrong"}`;
      banner.innerHTML = isRight
        ? `<span>✓ Jawaban Anda Benar!</span><span>Kunci Jawaban: ${LETTERS[item.correctIndex]}</span>`
        : `<span>✕ Kurang Tepat (Anda memilih ${LETTERS[chosen]})</span><span>Kunci Jawaban: ${LETTERS[item.correctIndex]}</span>`;
      $("feedback-explanation").innerHTML = formatMathHTML(q.explanation);
      $("feedback-concept").innerHTML = formatMathHTML(q.concept);
      feedbackPanel.hidden = false;
    } else {
      feedbackPanel.hidden = true;
    }

    // Navigation buttons
    $("btn-prev-question").disabled = idx === 0;
    const isLast = idx === total - 1;
    $("btn-next-question").textContent = isLast ? "Lihat Hasil Akhir ✓" : "Soal Berikutnya →";

    // Sidebar navigator & live progress
    const answeredCount = session.answers.filter((a) => a !== null).length;
    $("sidebar-progress-text").textContent = `${answeredCount} / ${total} terjawab`;
    $("quiz-progress-fill").style.width = `${Math.round((answeredCount / total) * 100)}%`;

    if (session.mode === "instant") {
      let ok = 0;
      let err = 0;
      session.answers.forEach((ans, i) => {
        if (ans !== null) {
          if (ans === session.items[i].correctIndex) ok++;
          else err++;
        }
      });
      $("live-correct").textContent = ok;
      $("live-wrong").textContent = err;
    }

    $("question-grid").innerHTML = session.items
      .map((it, i) => {
        const ans = session.answers[i];
        const classes = ["q-num-btn"];
        if (i === idx) classes.push("current");
        if (ans !== null) {
          if (session.mode === "instant") {
            classes.push(ans === it.correctIndex ? "is-correct" : "is-wrong");
          } else {
            classes.push("is-answered");
          }
        }
        if (persisted.bookmarks.includes(it.raw.id)) {
          classes.push("is-marked");
        }
        return `<button type="button" class="${classes.join(" ")}" data-jump-idx="${i}" aria-label="Soal ${i + 1}">${i + 1}</button>`;
      })
      .join("");
  }

  function finishQuizSession() {
    if (!session) return;
    stopSessionTimer();

    const elapsedSeconds = Math.round((Date.now() - session.startedAt) / 1000);

    // Record answers for evaluation mode
    if (session.mode === "eval") {
      session.items.forEach((item, i) => {
        const ans = session.answers[i];
        const isCorrect = ans !== null && ans === item.correctIndex;
        recordQuestionAnswer(item.raw.id, isCorrect);
      });
    }

    let correctCount = 0;
    const wrongQuestionIds = [];
    const rows = session.items.map((item, i) => {
      const chosen = session.answers[i];
      const isCorrect = chosen !== null && chosen === item.correctIndex;
      if (isCorrect) correctCount++;
      else wrongQuestionIds.push(item.raw.id);
      return {
        index: i + 1,
        raw: item.raw,
        options: item.options,
        correctIndex: item.correctIndex,
        chosenIndex: chosen,
        isCorrect
      };
    });

    const total = rows.length;
    const percent = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    if (session.isFullModuleTest && session.moduleScopeId !== null) {
      const prevBest = persisted.moduleBest[session.moduleScopeId] || 0;
      if (percent > prevBest) {
        persisted.moduleBest[session.moduleScopeId] = percent;
        saveState();
      }
    }

    lastResult = {
      title: session.title,
      mode: session.mode,
      total,
      correctCount,
      wrongCount: total - correctCount,
      percent,
      elapsedSeconds,
      rows,
      wrongQuestionIds,
      moduleScopeId: session.moduleScopeId,
      retryConfig: session.retryConfig
    };

    session = null;
    renderResultView("all");
    switchView("result");
  }

  // ==================== RESULT VIEW ====================
  function renderResultView(reviewFilter = "all") {
    if (!lastResult) return;

    const grade = getGradeInfo(lastResult.percent);
    const ring = $("result-score-ring");
    ring.className = `score-ring ${grade.ringClass}`;
    $("result-percent").textContent = `${lastResult.percent}%`;

    const gradePill = $("result-grade-pill");
    gradePill.className = `pill ${grade.pillClass}`;
    gradePill.textContent = grade.label;

    $("result-title").textContent = lastResult.title;
    $("result-message").textContent = grade.advice;

    $("result-meta-pills").innerHTML = `
      <span class="pill pill-success">✓ Benar: ${lastResult.correctCount}</span>
      <span class="pill pill-danger">✕ Salah/Kosong: ${lastResult.wrongCount}</span>
      <span class="pill pill-neutral">⏱ Durasi: ${formatDuration(lastResult.elapsedSeconds)}</span>
    `;

    const retryWrongBtn = $("btn-retry-wrong");
    if (lastResult.wrongCount > 0) {
      retryWrongBtn.hidden = false;
      $("result-wrong-num").textContent = lastResult.wrongCount;
    } else {
      retryWrongBtn.hidden = true;
    }

    // Breakdown: if single module, break down by KB 1 & KB 2; otherwise by Module
    const uniqueMods = new Set(lastResult.rows.map((r) => r.raw.moduleId));
    const breakdownMap = new Map();

    lastResult.rows.forEach((r) => {
      const mod = getModuleById(r.raw.moduleId);
      const key =
        uniqueMods.size === 1 ? `KB ${r.raw.kb}` : `${mod ? mod.code : "Modul"}: ${mod ? mod.title : ""}`;
      if (!breakdownMap.has(key)) breakdownMap.set(key, { label: key, ok: 0, total: 0 });
      const entry = breakdownMap.get(key);
      entry.total++;
      if (r.isCorrect) entry.ok++;
    });

    $("result-breakdown-grid").innerHTML = Array.from(breakdownMap.values())
      .map((item) => {
        const pct = Math.round((item.ok / item.total) * 100);
        return `
          <div class="breakdown-item">
            <div class="breakdown-top">
              <span>${escapeHtml(item.label)}</span>
              <span>${item.ok}/${item.total} (${pct}%)</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${pct >= 80 ? "passed" : ""}" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    // Filter chips state
    document.querySelectorAll("[data-review-filter]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.reviewFilter === reviewFilter);
    });

    const filteredRows = lastResult.rows.filter((r) => {
      if (reviewFilter === "wrong") return !r.isCorrect;
      if (reviewFilter === "bookmarked") return persisted.bookmarks.includes(r.raw.id);
      return true;
    });

    if (filteredRows.length === 0) {
      $("review-list").innerHTML = `
        <div class="empty-state">
          <p>Tidak ada butir soal pada filter ulasan ini.</p>
        </div>
      `;
      return;
    }

    $("review-list").innerHTML = filteredRows
      .map((r) => {
        const mod = getModuleById(r.raw.moduleId);
        const userAnsText =
          r.chosenIndex !== null
            ? `${LETTERS[r.chosenIndex]}. ${formatMathHTML(r.options[r.chosenIndex])}`
            : "Tidak dijawab";
        const correctText = `${LETTERS[r.correctIndex]}. ${formatMathHTML(r.options[r.correctIndex])}`;

        return `
          <article class="review-card ${r.isCorrect ? "is-correct" : "is-wrong"}">
            <div class="review-card-head">
              <div class="question-tags">
                <span class="q-counter">Soal #${r.index}</span>
                <span class="pill pill-neutral">${mod ? mod.code : "Modul"} • KB ${r.raw.kb}</span>
                <span class="pill ${r.isCorrect ? "pill-success" : "pill-danger"}">
                  ${r.isCorrect ? "✓ Benar" : "✕ Salah"}
                </span>
              </div>
              <button type="button" class="btn-bookmark ${persisted.bookmarks.includes(r.raw.id) ? "active" : ""}" data-review-bookmark="${r.raw.id}">
                <span>${persisted.bookmarks.includes(r.raw.id) ? "★ Ditandai" : "☆ Tandai"}</span>
              </button>
            </div>
            <div class="review-q">${formatMathHTML(r.raw.question)}</div>
            <div class="review-answers">
              <div class="ans-box ${r.isCorrect ? "ok" : "err"}">
                <strong>Jawaban Anda</strong>
                <span>${userAnsText}</span>
              </div>
              <div class="ans-box ok">
                <strong>Kunci Jawaban</strong>
                <span>${correctText}</span>
              </div>
            </div>
            <p class="review-exp"><strong>Pembahasan:</strong> ${formatMathHTML(r.raw.explanation)}</p>
            <div class="concept-callout">
              <span class="concept-label">Konsep Kunci BMP</span>
              <p>${formatMathHTML(r.raw.concept)}</p>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // ==================== MODALS ====================
  function openSummaryModal(moduleId, fromQuiz = false) {
    const mod = getModuleById(moduleId);
    if (!mod) return;
    ui.summaryModuleId = moduleId;

    $("modal-summary-badge").textContent = `${mod.code} • ${mod.tag}`;
    $("modal-summary-title").textContent = mod.title;
    $("modal-summary-body").innerHTML = mod.kbs
      .map(
        (kb) => `
          <div class="summary-kb-block">
            <h4>Kegiatan Belajar ${kb.number}: ${escapeHtml(kb.title)}</h4>
            <ul>
              ${kb.concepts.map((c) => `<li>${formatMathHTML(c)}</li>`).join("")}
            </ul>
          </div>
        `
      )
      .join("");

    $("btn-summary-start-quiz").hidden = fromQuiz;
    $("modal-summary").hidden = false;
  }

  function openCustomModal() {
    const container = $("custom-module-list");
    container.innerHTML = DATA.modules
      .map(
        (mod) => `
          <label class="mod-check-item">
            <input type="checkbox" name="custom-mod" value="${mod.id}" checked />
            <span><strong>${escapeHtml(mod.code)}:</strong> ${escapeHtml(mod.title)}</span>
          </label>
        `
      )
      .join("");
    $("modal-custom").hidden = false;
  }

  function closeModal(modalId) {
    $(modalId).hidden = true;
  }

  // ==================== EVENT LISTENERS ====================
  function bindEvents() {
    $("btn-toggle-theme").addEventListener("click", toggleTheme);

    $("btn-brand-home").addEventListener("click", () => {
      stopSessionTimer();
      session = null;
      renderDashboard();
      switchView("dashboard");
    });

    // Mode & Shuffle prefs
    $("mode-instant-btn").addEventListener("click", () => {
      persisted.prefs.mode = "instant";
      saveState();
      renderPrefsBar();
    });
    $("mode-eval-btn").addEventListener("click", () => {
      persisted.prefs.mode = "eval";
      saveState();
      renderPrefsBar();
    });
    $("chk-shuffle-questions").addEventListener("change", (e) => {
      persisted.prefs.shuffleQuestions = e.target.checked;
      saveState();
    });
    $("chk-shuffle-options").addEventListener("change", (e) => {
      persisted.prefs.shuffleOptions = e.target.checked;
      saveState();
    });

    // Search & Filters
    $("input-search").addEventListener("input", (e) => {
      ui.search = e.target.value;
      renderModules();
    });

    document.querySelectorAll("[data-filter]").forEach((chip) => {
      chip.addEventListener("click", () => {
        ui.filter = chip.dataset.filter;
        document.querySelectorAll("[data-filter]").forEach((c) => {
          c.classList.toggle("active", c === chip);
        });
        renderModules();
      });
    });

    // Module Grid Delegation
    $("module-grid").addEventListener("click", (e) => {
      const startModBtn = e.target.closest("[data-start-mod]");
      if (startModBtn) {
        startModuleQuiz(Number(startModBtn.dataset.startMod), null);
        return;
      }
      const startKbBtn = e.target.closest("[data-start-kb]");
      if (startKbBtn) {
        const [mId, kbNum] = startKbBtn.dataset.startKb.split(":").map(Number);
        startModuleQuiz(mId, kbNum);
        return;
      }
      const summaryBtn = e.target.closest("[data-open-summary]");
      if (summaryBtn) {
        openSummaryModal(Number(summaryBtn.dataset.openSummary), false);
      }
    });

    // Hero & Topbar Quick Actions
    $("btn-quick-random").addEventListener("click", () => {
      const sample = shuffleArray(DATA.questions).slice(0, 10);
      startQuizSession({
        title: "Kuis Acak Cepat MATA4101 (10 Soal)",
        questions: sample,
        shuffleQuestions: false
      });
    });

    $("btn-open-custom").addEventListener("click", openCustomModal);
    $("btn-hero-custom").addEventListener("click", openCustomModal);

    $("btn-open-wrong-bank").addEventListener("click", () => {
      const wrongQs = DATA.questions.filter((q) => persisted.wrongIds.includes(q.id));
      if (wrongQs.length === 0) {
        showToast("Belum ada soal salah — pertahankan skor Anda!");
        return;
      }
      startQuizSession({
        title: `Latih Ulang Soal Salah (${wrongQs.length} Soal)`,
        questions: wrongQs,
        mode: "instant"
      });
    });

    $("btn-open-bookmarks").addEventListener("click", () => {
      const markedQs = DATA.questions.filter((q) => persisted.bookmarks.includes(q.id));
      if (markedQs.length === 0) {
        showToast("Belum ada soal yang ditandai. Tekan ★ Tandai saat mengerjakan kuis.");
        return;
      }
      startQuizSession({
        title: `Latihan Soal Ditandai (${markedQs.length} Soal)`,
        questions: markedQs,
        mode: "instant"
      });
    });

    // Two-step Reset Progress (no blocking browser confirm)
    $("btn-reset-progress").addEventListener("click", () => {
      const now = Date.now();
      const btn = $("btn-reset-progress");
      if (now < ui.resetConfirmUntil) {
        const keepTheme = persisted.theme;
        persisted = defaultPersisted();
        persisted.theme = keepTheme;
        saveState();
        ui.resetConfirmUntil = 0;
        btn.textContent = "Reset Progres";
        renderDashboard();
        showToast("Seluruh progres belajar berhasil direset.");
      } else {
        ui.resetConfirmUntil = now + 4000;
        btn.textContent = "Klik lagi untuk konfirmasi";
        setTimeout(() => {
          if (Date.now() >= ui.resetConfirmUntil) {
            btn.textContent = "Reset Progres";
          }
        }, 4100);
      }
    });

    // Quiz Arena Interactions
    $("options-list").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-opt-idx]");
      if (!btn || btn.disabled) return;
      selectOption(Number(btn.dataset.optIdx));
    });

    $("question-grid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-jump-idx]");
      if (!btn || !session) return;
      session.currentIndex = Number(btn.dataset.jumpIdx);
      renderQuizState();
    });

    $("btn-prev-question").addEventListener("click", () => {
      if (!session || session.currentIndex <= 0) return;
      session.currentIndex--;
      renderQuizState();
    });

    $("btn-next-question").addEventListener("click", () => {
      if (!session) return;
      if (session.currentIndex < session.items.length - 1) {
        session.currentIndex++;
        renderQuizState();
      } else {
        finishQuizSession();
      }
    });

    $("btn-toggle-bookmark").addEventListener("click", () => {
      if (!session) return;
      const qId = session.items[session.currentIndex].raw.id;
      toggleBookmark(qId);
    });

    $("btn-quiz-concept").addEventListener("click", () => {
      if (!session) return;
      const q = session.items[session.currentIndex].raw;
      openSummaryModal(q.moduleId, true);
    });

    $("btn-finish-quiz").addEventListener("click", finishQuizSession);

    $("btn-exit-quiz").addEventListener("click", () => {
      if (!session) {
        renderDashboard();
        switchView("dashboard");
        return;
      }
      const hasUnfinishedEval =
        session.mode === "eval" && session.answers.some((a) => a !== null);
      if (hasUnfinishedEval && Date.now() >= ui.exitConfirmUntil) {
        ui.exitConfirmUntil = Date.now() + 4000;
        $("btn-exit-quiz").textContent = "Klik lagi untuk keluar";
        showToast("Ujian evaluasi belum dikumpulkan. Klik lagi jika yakin keluar.");
        setTimeout(() => {
          if (session && Date.now() >= ui.exitConfirmUntil) {
            $("btn-exit-quiz").textContent = "← Beranda";
          }
        }, 4100);
        return;
      }
      stopSessionTimer();
      session = null;
      renderDashboard();
      switchView("dashboard");
    });

    // Result View Interactions
    $("btn-result-home").addEventListener("click", () => {
      renderDashboard();
      switchView("dashboard");
    });

    $("btn-retry-same").addEventListener("click", () => {
      if (!lastResult || !lastResult.retryConfig) return;
      const cfg = lastResult.retryConfig;
      const qs = DATA.questions.filter((q) => cfg.questionIds.includes(q.id));
      startQuizSession({
        title: cfg.title,
        questions: qs,
        mode: cfg.mode,
        shuffleQuestions: true,
        shuffleOptions: true,
        timerMinutes: cfg.timerMinutes,
        moduleScopeId: cfg.moduleScopeId,
        isFullModuleTest: cfg.isFullModuleTest,
        retryConfig: cfg
      });
    });

    $("btn-retry-wrong").addEventListener("click", () => {
      if (!lastResult) return;
      const qs = DATA.questions.filter((q) => lastResult.wrongQuestionIds.includes(q.id));
      startQuizSession({
        title: `Perbaikan Soal Salah — ${lastResult.title}`,
        questions: qs,
        mode: "instant",
        shuffleQuestions: true,
        shuffleOptions: true
      });
    });

    document.querySelectorAll("[data-review-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderResultView(btn.dataset.reviewFilter);
      });
    });

    $("review-list").addEventListener("click", (e) => {
      const bmBtn = e.target.closest("[data-review-bookmark]");
      if (!bmBtn) return;
      toggleBookmark(bmBtn.dataset.reviewBookmark);
      const activeFilter =
        document.querySelector("[data-review-filter].active")?.dataset.reviewFilter || "all";
      renderResultView(activeFilter);
    });

    // Modals Close & Actions
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.hidden = true;
      });
    });

    $("btn-summary-start-quiz").addEventListener("click", () => {
      const mId = ui.summaryModuleId;
      closeModal("modal-summary");
      if (mId) startModuleQuiz(mId, null);
    });

    $("btn-select-all-mods").addEventListener("click", () => {
      document.querySelectorAll('input[name="custom-mod"]').forEach((el) => {
        el.checked = true;
      });
    });

    $("btn-clear-all-mods").addEventListener("click", () => {
      document.querySelectorAll('input[name="custom-mod"]').forEach((el) => {
        el.checked = false;
      });
    });

    $("btn-start-custom-quiz").addEventListener("click", () => {
      const selectedMods = Array.from(
        document.querySelectorAll('input[name="custom-mod"]:checked')
      ).map((el) => Number(el.value));

      if (selectedMods.length === 0) {
        showToast("Pilih minimal 1 modul terlebih dahulu.");
        return;
      }

      const pool = DATA.questions.filter((q) => selectedMods.includes(q.moduleId));
      const desiredCount = Number($("custom-count").value);
      const count = Math.min(desiredCount, pool.length);
      const picked = shuffleArray(pool).slice(0, count);
      const timerMinutes = Number($("custom-timer").value);
      const mode =
        document.querySelector('input[name="custom-mode"]:checked')?.value || "instant";

      closeModal("modal-custom");
      startQuizSession({
        title: `Simulasi Campuran (${selectedMods.length} Modul • ${picked.length} Soal)`,
        questions: picked,
        mode,
        shuffleQuestions: false,
        shuffleOptions: persisted.prefs.shuffleOptions,
        timerMinutes
      });
    });

    // Keyboard Shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!$("modal-summary").hidden) closeModal("modal-summary");
        if (!$("modal-custom").hidden) closeModal("modal-custom");
        return;
      }

      if (ui.activeView !== "quiz" || !session) return;
      if (!$("modal-summary").hidden || !$("modal-custom").hidden) return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;

      const key = e.key.toLowerCase();
      const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };

      if (key === "arrowright") {
        e.preventDefault();
        $("btn-next-question").click();
      } else if (key === "arrowleft") {
        e.preventDefault();
        $("btn-prev-question").click();
      } else if (key === "t") {
        e.preventDefault();
        $("btn-toggle-bookmark").click();
      } else if (Object.prototype.hasOwnProperty.call(keyMap, key)) {
        selectOption(keyMap[key]);
      }
    });
  }

  // ==================== INIT ====================
  applyTheme();
  bindEvents();
  renderDashboard();
})();
