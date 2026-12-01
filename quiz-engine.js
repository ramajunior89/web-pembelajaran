(() => {
  "use strict";

  const SUBJECT = window.UT_SUBJECT_CONFIG;
  if (!SUBJECT) return;

  const LETTERS = ["A", "B", "C", "D"];
  const STORAGE_KEY = `ut_bmp_quiz_${SUBJECT.id}_v1`;

  // ==================== PERSISTENCE ====================
  function defaultPersisted() {
    return {
      bestScore: null,
      seenIds: [],
      lastSessionIds: [],
      sessionCount: 0,
      history: []
    };
  }

  function loadPersisted() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultPersisted();
      const parsed = JSON.parse(raw);
      const validIds = new Set(SUBJECT.questions.map((q) => q.id));
      return {
        bestScore: typeof parsed.bestScore === "number" ? parsed.bestScore : null,
        seenIds: Array.isArray(parsed.seenIds) ? parsed.seenIds.filter((id) => validIds.has(id)) : [],
        lastSessionIds: Array.isArray(parsed.lastSessionIds)
          ? parsed.lastSessionIds.filter((id) => validIds.has(id))
          : [],
        sessionCount: Number(parsed.sessionCount) || 0,
        history: Array.isArray(parsed.history) ? parsed.history.slice(0, 5) : []
      };
    } catch {
      return defaultPersisted();
    }
  }

  let persisted = loadPersisted();

  function savePersisted() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Safe fallback in-memory
    }
  }

  // ==================== RUNTIME STATE ====================
  const state = {
    screen: "menu", // "menu" | "quiz" | "result"
    selectedCount: SUBJECT.defaultCount || 40,
    selectedModule: "all",
    composition: "new100", // "new100" | "mix7030"
    shuffleQuestions: true,
    shuffleOptions: true,
    showTimer: true,
    questions: [], // Prepared session questions
    currentIndex: 0,
    answers: {}, // index -> { chosen, isCorrect }
    sessionMeta: { modeLabel: "", newCount: 0, repeatCount: 0, cycleReset: false },
    isWrongRetry: false,
    elapsedSeconds: 0,
    timerId: null,
    reviewFilter: "all"
  };

  let modalConfirmCallback = null;

  // ==================== HELPERS ====================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatContent(str) {
    let safe = escapeHtml(str);
    safe = safe.replace(/\^\(([^)]+)\)/g, "<sup>($1)</sup>");
    safe = safe.replace(/\^([a-zA-Z0-9ℵ₀]+)/g, "<sup>$1</sup>");
    safe = safe.replace(/\n/g, "<br>");
    return safe;
  }

  function randomInt(maxExclusive) {
    if (window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      return buf[0] % maxExclusive;
    }
    return Math.floor(Math.random() * maxExclusive);
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = randomInt(i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function getPool(modFilter) {
    if (modFilter === "all") return SUBJECT.questions;
    const modNum = Number(modFilter);
    return SUBJECT.questions.filter((q) => q.modul === modNum);
  }

  function getModuleTitle(modNum) {
    const m = SUBJECT.modules.find((item) => item.id === modNum);
    return m ? m.title : `Modul ${modNum}`;
  }

  function $(id) {
    return document.getElementById(id);
  }

  // ==================== BUILD STATIC SHELL ====================
  function buildShell() {
    const root = $("quiz-app-root");
    document.body.setAttribute("data-accent", SUBJECT.theme || "emerald");

    root.innerHTML = `
      <header class="topbar">
        <div class="container topbar-inner">
          <div class="brand">
            <a href="../index.html" class="btn-header" title="Kembali ke Daftar Mapel">← Mapel</a>
            <div class="brand-icon">${escapeHtml(SUBJECT.shortCode || SUBJECT.code)}</div>
            <div class="brand-meta">
              <div class="brand-kicker">${escapeHtml(SUBJECT.code)} • ${escapeHtml(SUBJECT.subtitle)}</div>
              <h1 class="brand-title">${escapeHtml(SUBJECT.title)}</h1>
            </div>
          </div>
          <div class="topbar-actions">
            <span id="header-timer" class="timer-pill hidden">00:00</span>
            <button id="btn-header-home" type="button" class="btn-header hidden">Beranda Mapel</button>
          </div>
        </div>
      </header>

      <main class="container main-shell">
        <!-- SCREEN 1: MENU -->
        <section id="screen-menu" class="stack-lg fade-in">
          <div class="card">
            <div class="hero-badges">
              <span class="pill pill-accent">${escapeHtml(SUBJECT.code)} • ${SUBJECT.questions.length} Bank Soal</span>
              <span class="pill pill-neutral" id="badge-session-num">Sesi ke-1</span>
            </div>
            <h2 class="hero-title">Kuis Latihan UAS — ${escapeHtml(SUBJECT.title)}</h2>
            <p class="hero-desc">${escapeHtml(SUBJECT.description)}</p>

            <div class="stats-strip">
              <div class="stat-box">
                <div class="stat-num">${SUBJECT.questions.length}</div>
                <div class="stat-label">Total Bank Soal</div>
              </div>
              <div class="stat-box">
                <div class="stat-num">${SUBJECT.modules.length} Modul</div>
                <div class="stat-label">Cakupan BMP UT</div>
              </div>
              <div class="stat-box">
                <div class="stat-num" id="best-score-display">—</div>
                <div class="stat-label">Skor Terbaikmu</div>
              </div>
            </div>
          </div>

          <div class="card stack-md">
            <!-- 1. Paket Jumlah Soal -->
            <div class="config-block">
              <div class="config-head">
                <h3 class="config-title">1. Pilih Paket Jumlah Soal</h3>
                <span class="config-sub" id="pool-info">${SUBJECT.questions.length} soal tersedia</span>
              </div>
              <div class="grid-4" id="package-grid"></div>
            </div>

            <!-- 2. Komposisi Soal Antar Sesi -->
            <div class="config-block" id="comp-section">
              <div class="config-head">
                <h3 class="config-title">2. Komposisi Soal Antar Sesi</h3>
                <span class="config-sub hidden" id="comp-disabled-note">Aktifkan "Acak urutan soal" untuk memakai mode ini</span>
              </div>
              <div class="grid-2" id="comp-grid">
                <button type="button" class="choice-card active" data-comp="new100">
                  <div class="choice-top">
                    <span class="choice-title">100% Soal Baru</span>
                    <span class="pill pill-accent">Tanpa Pengulangan</span>
                  </div>
                  <p class="choice-desc">Memprioritaskan soal yang belum pernah keluar hingga seluruh bank soal habis sebelum siklus baru.</p>
                </button>
                <button type="button" class="choice-card" data-comp="mix7030">
                  <div class="choice-top">
                    <span class="choice-title">70% Beda · 30% Sama</span>
                    <span class="pill pill-warn">Mode Review</span>
                  </div>
                  <p class="choice-desc">Mulai sesi ke-2, memadukan ~70% soal baru dengan ~30% soal review dari sesi sebelumnya.</p>
                </button>
              </div>

              <div class="coverage-box">
                <div class="coverage-row">
                  <div>
                    <div class="coverage-title">Progres Cakupan Bank Soal (Siklus Aktif)</div>
                    <div class="coverage-text" id="coverage-text">0/0</div>
                  </div>
                  <button type="button" class="btn btn-outline btn-sm" id="btn-reset-cycle">Reset Siklus</button>
                </div>
                <div class="progress-track">
                  <div class="progress-fill" id="coverage-bar" style="width: 0%"></div>
                </div>
              </div>
            </div>

            <!-- 3. Cakupan Modul & Pengaturan -->
            <div class="config-block">
              <div class="grid-2">
                <div>
                  <div class="config-head">
                    <label for="select-module" class="config-title">3. Cakupan Modul</label>
                  </div>
                  <select id="select-module" class="select-input"></select>
                </div>
                <div>
                  <div class="config-head">
                    <span class="config-title">4. Pengaturan Latihan</span>
                  </div>
                  <div class="settings-box">
                    <label class="check-row">
                      <input type="checkbox" id="opt-shuffle-q" checked />
                      <span>Acak urutan pertanyaan</span>
                    </label>
                    <label class="check-row">
                      <input type="checkbox" id="opt-shuffle-opts" checked />
                      <span>Acak urutan pilihan A/B/C/D</span>
                    </label>
                    <label class="check-row">
                      <input type="checkbox" id="opt-timer" checked />
                      <span>Tampilkan penghitung waktu belajar</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div class="config-block">
              <button type="button" id="btn-start-quiz" class="btn btn-primary btn-block">
                <span id="btn-start-label">Mulai Kuis</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          <div id="history-card" class="card hidden">
            <div class="config-head">
              <h3 class="config-title">Riwayat Latihan Terakhir</h3>
              <button type="button" id="btn-clear-history" class="btn btn-ghost btn-sm">Hapus</button>
            </div>
            <div id="history-list" class="stack-md"></div>
          </div>
        </section>

        <!-- SCREEN 2: ACTIVE QUIZ -->
        <section id="screen-quiz" class="hidden stack-md fade-in">
          <div class="quiz-comp-banner">
            <span id="quiz-comp-text">Komposisi Sesi</span>
            <span id="quiz-cycle-pill" class="pill pill-warn hidden">Siklus Baru Otomatis</span>
          </div>

          <div class="card quiz-status-card">
            <div class="quiz-status-top">
              <div class="quiz-status-left">
                <strong id="quiz-progress-text">Soal 1 dari 40</strong>
                <span id="quiz-module-pill" class="pill pill-accent">Modul 1</span>
                <span id="quiz-tag-pill" class="pill pill-neutral hidden">Baru</span>
              </div>
              <div class="quiz-status-right">
                <span class="pill pill-success">✓ Benar: <span id="live-correct">0</span></span>
                <span class="pill pill-danger">✕ Salah: <span id="live-wrong">0</span></span>
                <button type="button" id="btn-toggle-grid" class="btn btn-outline btn-sm">Daftar Nomor</button>
              </div>
            </div>
            <div class="progress-track">
              <div class="progress-fill" id="quiz-progress-bar" style="width: 0%"></div>
            </div>

            <div id="q-grid-panel" class="q-grid-panel hidden">
              <div class="config-head">
                <span class="config-sub">Klik nomor untuk melompat ke soal</span>
              </div>
              <div id="q-grid" class="q-grid"></div>
            </div>
          </div>

          <article class="card">
            <div class="q-meta-row">
              <span id="q-kicker" class="q-kicker">Modul 1</span>
              <span id="q-id-label" class="config-sub">Kode: M1</span>
            </div>

            <h2 id="q-text" class="q-text"></h2>
            <div id="q-options" class="options-list"></div>

            <div id="feedback-box" class="feedback-box hidden">
              <div id="feedback-title" class="feedback-title"></div>
              <div id="feedback-key" class="feedback-key"></div>
              <p id="feedback-exp" class="feedback-exp"></p>
              <p id="feedback-note" class="feedback-note hidden"></p>
            </div>

            <div class="quiz-footer-nav">
              <button type="button" id="btn-prev" class="btn btn-outline">← Sebelumnya</button>
              <span class="shortcut-tip">Pintasan: A–D pilih jawaban • Enter lanjut</span>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <button type="button" id="btn-finish-early" class="btn btn-outline hidden">Lihat Hasil</button>
                <button type="button" id="btn-next" class="btn btn-primary">Selanjutnya →</button>
              </div>
            </div>
          </article>
        </section>

        <!-- SCREEN 3: RESULT -->
        <section id="screen-result" class="hidden stack-lg fade-in">
          <div class="card">
            <div class="result-summary-layout">
              <div class="score-ring-wrap">
                <svg class="score-ring-svg" viewBox="0 0 120 120" aria-hidden="true">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="#e2e8f0" stroke-width="11" />
                  <circle id="res-ring" cx="60" cy="60" r="50" fill="none" stroke="#047857" stroke-width="11"
                    stroke-linecap="round" stroke-dasharray="314.16" stroke-dashoffset="314.16"
                    style="transition: stroke-dashoffset 0.6s ease-out;" />
                </svg>
                <div class="score-ring-center">
                  <span id="res-score" class="score-big">0</span>
                  <span class="score-sub">Nilai (0–100)</span>
                </div>
              </div>

              <div class="result-details">
                <span id="res-grade-pill" class="pill pill-accent">Hasil</span>
                <h2 id="res-title">Hasil Latihan</h2>
                <p id="res-desc"></p>
                <p id="res-cycle-summary" style="margin-top:6px; font-size:0.8rem;"></p>

                <div class="result-stat-grid">
                  <div class="stat-box">
                    <div class="stat-num" id="res-total">0</div>
                    <div class="stat-label">Total Soal</div>
                  </div>
                  <div class="stat-box">
                    <div class="stat-num" style="color:var(--success)" id="res-correct">0</div>
                    <div class="stat-label">Benar</div>
                  </div>
                  <div class="stat-box">
                    <div class="stat-num" style="color:var(--danger)" id="res-wrong">0</div>
                    <div class="stat-label">Salah</div>
                  </div>
                  <div class="stat-box">
                    <div class="stat-num" id="res-time">00:00</div>
                    <div class="stat-label">Durasi</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="result-actions">
              <button type="button" id="btn-retry-next" class="btn btn-primary">Ulangi Kuis (Sesi Berikutnya)</button>
              <button type="button" id="btn-retry-wrong" class="btn btn-danger hidden">Latih Soal Salah</button>
              <button type="button" id="btn-back-menu" class="btn btn-outline">Ubah Paket / Modul</button>
            </div>
          </div>

          <div id="res-breakdown-card" class="card">
            <div class="config-head">
              <h3 class="config-title">Ringkasan Penguasaan per Modul</h3>
              <span class="config-sub">Target penguasaan minimal UT: 80%</span>
            </div>
            <div id="res-breakdown-list"></div>
          </div>

          <div class="card">
            <div class="review-head">
              <div>
                <h3 class="config-title">Evaluasi Jawaban &amp; Pembahasan</h3>
                <span class="config-sub">Tinjau kembali soal sebelum UAS</span>
              </div>
              <div class="filter-pills">
                <button type="button" class="filter-pill active" data-rev-filter="all">Semua</button>
                <button type="button" class="filter-pill" data-rev-filter="wrong">Salah Saja</button>
                <button type="button" class="filter-pill" data-rev-filter="correct">Benar Saja</button>
              </div>
            </div>
            <div id="res-review-list"></div>
          </div>
        </section>
      </main>

      <footer class="footer">
        ${escapeHtml(SUBJECT.code)} — ${escapeHtml(SUBJECT.title)} • Sumber: Bank Soal BMP Universitas Terbuka
      </footer>

      <div id="confirm-modal" class="modal-backdrop hidden" role="dialog" aria-modal="true">
        <div class="modal-card">
          <h3 id="modal-title">Konfirmasi</h3>
          <p id="modal-msg"></p>
          <div class="modal-actions">
            <button type="button" id="modal-cancel" class="btn btn-outline btn-sm">Batal</button>
            <button type="button" id="modal-ok" class="btn btn-danger btn-sm">Ya, Lanjutkan</button>
          </div>
        </div>
      </div>
    `;
  }

  // ==================== TIMER ====================
  function stopTimer() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function startTimer() {
    stopTimer();
    state.elapsedSeconds = 0;
    $("header-timer").textContent = "00:00";
    $("header-timer").classList.toggle("hidden", !state.showTimer);
    state.timerId = setInterval(() => {
      state.elapsedSeconds += 1;
      $("header-timer").textContent = formatTime(state.elapsedSeconds);
    }, 1000);
  }

  // ==================== MENU RENDERING ====================
  function renderMenu() {
    const pool = getPool(state.selectedModule);
    const poolIds = new Set(pool.map((q) => q.id));
    const seenCount = persisted.seenIds.filter((id) => poolIds.has(id)).length;
    const unseenCount = Math.max(0, pool.length - seenCount);
    const pct = pool.length > 0 ? Math.round((seenCount / pool.length) * 100) : 0;

    $("badge-session-num").textContent = `Sesi ke-${persisted.sessionCount + 1}`;
    $("best-score-display").textContent =
      persisted.bestScore !== null ? `${persisted.bestScore}/100` : "—";
    $("pool-info").textContent = `${pool.length} soal tersedia`;

    $("coverage-text").textContent =
      unseenCount > 0
        ? `${unseenCount} dari ${pool.length} soal belum keluar (${seenCount} sudah dicoba)`
        : `Semua ${pool.length} soal sudah keluar! Sesi berikutnya memulai siklus baru.`;
    $("coverage-bar").style.width = `${pct}%`;

    // Package cards
    const pkgs = SUBJECT.packages || [20, 40, 60, "all"];
    if (typeof state.selectedCount === "number" && state.selectedCount > pool.length) {
      state.selectedCount = "all";
    }
    const pkgLabels = {
      10: "Latihan Singkat",
      20: "Latihan Cepat",
      40: "Simulasi Standar UAS",
      60: "Latihan Intensif",
      all: "Seluruh Bank Soal"
    };
    $("package-grid").innerHTML = pkgs
      .map((pkg) => {
        const disabled = typeof pkg === "number" && pkg > pool.length;
        const active = state.selectedCount === pkg && !disabled;
        const label = pkg === "all" ? `Semua (${pool.length})` : `${pkg} Soal`;
        const desc = pkgLabels[pkg] || "Paket Latihan";
        const badge = pkg === 40 ? `<span class="pill pill-accent">UAS</span>` : "";
        return `
          <button type="button" class="choice-card ${active ? "active" : ""}" data-pkg="${pkg}" ${disabled ? "disabled" : ""}>
            <div class="choice-top">
              <span class="choice-title">${label}</span>
              ${badge}
            </div>
            <p class="choice-desc">${desc}</p>
          </button>
        `;
      })
      .join("");

    // Composition cards
    const shufQ = state.shuffleQuestions;
    $("comp-disabled-note").classList.toggle("hidden", shufQ);
    $("comp-grid").style.opacity = shufQ ? "1" : "0.5";
    document.querySelectorAll("[data-comp]").forEach((btn) => {
      btn.disabled = !shufQ;
      btn.classList.toggle("active", btn.dataset.comp === state.composition);
    });

    const effectiveCount =
      state.selectedCount === "all" ? pool.length : Math.min(Number(state.selectedCount), pool.length);
    $("btn-start-label").textContent = `Mulai Kuis (${effectiveCount} Soal)`;

    // History list
    if (persisted.history.length > 0) {
      $("history-card").classList.remove("hidden");
      $("history-list").innerHTML = persisted.history
        .map(
          (h) => `
            <div class="history-row">
              <div>
                <strong>${escapeHtml(h.scope)}</strong>
                <span class="config-sub"> • ${h.total} soal • ${escapeHtml(h.date)}</span>
              </div>
              <strong style="color:${h.score >= 80 ? "var(--success)" : "var(--warn)"}">${h.score} (${h.correct}/${h.total})</strong>
            </div>
          `
        )
        .join("");
    } else {
      $("history-card").classList.add("hidden");
    }
  }

  function populateModuleDropdown() {
    const sel = $("select-module");
    sel.innerHTML = `<option value="all">Semua Modul (Modul 1–${SUBJECT.modules.length} · Acak Proporsional)</option>`;
    SUBJECT.modules.forEach((m) => {
      const count = SUBJECT.questions.filter((q) => q.modul === m.id).length;
      const opt = document.createElement("option");
      opt.value = String(m.id);
      opt.textContent = `Modul ${m.id}: ${m.title} (${count} soal)`;
      sel.appendChild(opt);
    });
  }

  // ==================== SELECTION ALGORITHM ====================
  function pickBalanced(list, n) {
    if (n <= 0 || list.length === 0) return [];
    if (list.length <= n) return shuffleArray(list);
    if (state.selectedModule !== "all") return shuffleArray(list).slice(0, n);

    const groups = {};
    list.forEach((q) => {
      if (!groups[q.modul]) groups[q.modul] = [];
      groups[q.modul].push(q);
    });
    const keys = shuffleArray(Object.keys(groups));
    keys.forEach((k) => {
      groups[k] = shuffleArray(groups[k]);
    });
    const out = [];
    let progress = true;
    while (out.length < n && progress) {
      progress = false;
      for (const k of keys) {
        if (out.length >= n) break;
        if (groups[k].length > 0) {
          out.push(groups[k].pop());
          progress = true;
        }
      }
    }
    return shuffleArray(out);
  }

  function buildSessionQuestions() {
    const pool = getPool(state.selectedModule);
    const target =
      state.selectedCount === "all" ? pool.length : Math.min(Number(state.selectedCount), pool.length);

    if (!state.shuffleQuestions) {
      const ordered = pool.slice(0, target).map((q) => ({ raw: q, tag: "baru" }));
      return {
        items: ordered,
        meta: {
          modeLabel: `Urutan Asli Modul (${ordered.length} Soal)`,
          newCount: ordered.length,
          repeatCount: 0,
          cycleReset: false
        }
      };
    }

    const seenSet = new Set(persisted.seenIds);
    const lastSet = new Set(persisted.lastSessionIds);
    const unseenPool = pool.filter((q) => !seenSet.has(q.id));
    const lastPool = pool.filter((q) => lastSet.has(q.id));
    const otherSeenPool = pool.filter((q) => seenSet.has(q.id) && !lastSet.has(q.id));
    const hasHistory = lastPool.length > 0 || otherSeenPool.length > 0;

    let repeatPicked = [];
    let newPicked = [];
    let cycleReset = false;

    const useMix = state.composition === "mix7030" && hasHistory && target < pool.length;

    if (useMix) {
      const desiredRepeat = Math.max(1, Math.round(target * 0.3));
      repeatPicked = shuffleArray(lastPool).slice(0, desiredRepeat);
      if (repeatPicked.length < desiredRepeat && otherSeenPool.length > 0) {
        repeatPicked.push(
          ...shuffleArray(otherSeenPool).slice(0, desiredRepeat - repeatPicked.length)
        );
      }
    }

    const repeatIds = new Set(repeatPicked.map((q) => q.id));
    const neededNew = target - repeatPicked.length;

    if (unseenPool.length >= neededNew) {
      newPicked = pickBalanced(unseenPool, neededNew);
    } else {
      newPicked = shuffleArray(unseenPool);
      const stillNeeded = neededNew - newPicked.length;
      cycleReset = true;
      const poolIdSet = new Set(pool.map((q) => q.id));
      persisted.seenIds = persisted.seenIds.filter((id) => !poolIdSet.has(id));
      const excluded = new Set([...repeatIds, ...newPicked.map((q) => q.id)]);
      const refill = pool.filter((q) => !excluded.has(q.id));
      if (stillNeeded > 0 && refill.length > 0) {
        newPicked.push(...pickBalanced(refill, stillNeeded));
      }
    }

    const combined = shuffleArray([
      ...newPicked.map((q) => ({ raw: q, tag: "baru" })),
      ...repeatPicked.map((q) => ({ raw: q, tag: "review" }))
    ]);

    const currentIds = combined.map((c) => c.raw.id);
    persisted.seenIds = Array.from(new Set([...persisted.seenIds, ...currentIds]));
    persisted.lastSessionIds = currentIds;
    persisted.sessionCount += 1;
    savePersisted();

    const modeLabel =
      repeatPicked.length > 0
        ? `Komposisi: ${newPicked.length} Soal Baru · ${repeatPicked.length} Soal Review`
        : `Komposisi: ${newPicked.length} Soal Baru (100% Baru)`;

    return {
      items: combined,
      meta: {
        modeLabel,
        newCount: newPicked.length,
        repeatCount: repeatPicked.length,
        cycleReset
      }
    };
  }

  function prepareOptions(items) {
    return items.map(({ raw, tag }) => {
      if (!state.shuffleOptions) {
        return {
          raw,
          tag,
          options: raw.options.slice(),
          correctIndex: raw.answer
        };
      }
      const mapped = raw.options.map((text, idx) => ({ text, ok: idx === raw.answer }));
      const shuf = shuffleArray(mapped);
      return {
        raw,
        tag,
        options: shuf.map((x) => x.text),
        correctIndex: shuf.findIndex((x) => x.ok)
      };
    });
  }

  // ==================== SCREEN SWITCHING ====================
  function switchScreen(name) {
    state.screen = name;
    $("screen-menu").classList.toggle("hidden", name !== "menu");
    $("screen-quiz").classList.toggle("hidden", name !== "quiz");
    $("screen-result").classList.toggle("hidden", name !== "result");
    $("btn-header-home").classList.toggle("hidden", name === "menu");
    if (name !== "quiz") {
      $("header-timer").classList.add("hidden");
    } else if (state.showTimer) {
      $("header-timer").classList.remove("hidden");
    }
    if (name === "menu") renderMenu();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== QUIZ RUNNER ====================
  function startQuiz(customWrongList = null) {
    state.shuffleQuestions = $("opt-shuffle-q").checked;
    state.shuffleOptions = $("opt-shuffle-opts").checked;
    state.showTimer = $("opt-timer").checked;

    if (customWrongList && customWrongList.length > 0) {
      state.isWrongRetry = true;
      const base = state.shuffleQuestions ? shuffleArray(customWrongList) : customWrongList.slice();
      state.questions = prepareOptions(base.map((q) => ({ raw: q, tag: "review" })));
      state.sessionMeta = {
        modeLabel: `Mode Fokus: Mengulang ${base.length} Soal Salah`,
        newCount: 0,
        repeatCount: base.length,
        cycleReset: false
      };
    } else {
      state.isWrongRetry = false;
      const built = buildSessionQuestions();
      state.questions = prepareOptions(built.items);
      state.sessionMeta = built.meta;
    }

    state.currentIndex = 0;
    state.answers = {};
    $("q-grid-panel").classList.add("hidden");
    startTimer();
    switchScreen("quiz");
    renderQuestion();
  }

  function renderQuestion() {
    const item = state.questions[state.currentIndex];
    const q = item.raw;
    const total = state.questions.length;
    const ansRecord = state.answers[state.currentIndex] || null;
    const isAnswered = ansRecord !== null;

    $("quiz-comp-text").textContent = state.sessionMeta.modeLabel;
    $("quiz-cycle-pill").classList.toggle("hidden", !state.sessionMeta.cycleReset);

    $("quiz-progress-text").textContent = `Soal ${state.currentIndex + 1} dari ${total}`;
    $("quiz-module-pill").textContent = `Modul ${q.modul}`;

    const tagPill = $("quiz-tag-pill");
    if (item.tag === "review") {
      tagPill.className = "pill pill-warn";
      tagPill.textContent = "Review";
      tagPill.classList.remove("hidden");
    } else if (state.shuffleQuestions) {
      tagPill.className = "pill pill-accent";
      tagPill.textContent = "Soal Baru";
      tagPill.classList.remove("hidden");
    } else {
      tagPill.classList.add("hidden");
    }

    // Live tallies
    let okCount = 0;
    let errCount = 0;
    Object.values(state.answers).forEach((a) => {
      if (a.isCorrect) okCount++;
      else errCount++;
    });
    $("live-correct").textContent = okCount;
    $("live-wrong").textContent = errCount;

    const pct = Math.round(((state.currentIndex + 1) / total) * 100);
    $("quiz-progress-bar").style.width = `${pct}%`;

    $("q-kicker").textContent = `Modul ${q.modul}: ${q.modulTitle || getModuleTitle(q.modul)} • ${q.label}`;
    $("q-id-label").textContent = `Kode: ${q.id}${q.noAsli ? ` (No. ${q.noAsli})` : ""}`;
    $("q-text").innerHTML = formatContent(q.q);

    // Options
    $("q-options").innerHTML = item.options
      .map((optText, idx) => {
        let cls = "option-btn";
        let badge = "";
        if (isAnswered) {
          if (idx === item.correctIndex) {
            cls += " correct";
            badge = "✓ Benar";
          } else if (idx === ansRecord.chosen) {
            cls += " wrong";
            badge = "✕ Pilihanmu";
          } else {
            cls += " muted";
          }
        }
        return `
          <button type="button" class="${cls}" data-opt="${idx}" ${isAnswered ? "disabled" : ""}>
            <span class="opt-letter">${LETTERS[idx]}</span>
            <span class="opt-text">${formatContent(optText)}</span>
            <span class="opt-badge">${badge}</span>
          </button>
        `;
      })
      .join("");

    // Feedback box
    const fb = $("feedback-box");
    if (isAnswered) {
      fb.className = `feedback-box ${ansRecord.isCorrect ? "ok" : "err"}`;
      $("feedback-title").textContent = ansRecord.isCorrect
        ? "Jawaban Benar!"
        : `Kurang Tepat — Kamu memilih ${LETTERS[ansRecord.chosen]}`;
      $("feedback-key").textContent = `Kunci Jawaban: ${LETTERS[item.correctIndex]}. ${item.options[item.correctIndex]}`;
      $("feedback-exp").innerHTML = formatContent(q.explanation || "");
      const noteEl = $("feedback-note");
      if (q.note) {
        noteEl.textContent = `Catatan BMP: ${q.note}`;
        noteEl.classList.remove("hidden");
      } else {
        noteEl.classList.add("hidden");
      }
      fb.classList.remove("hidden");
    } else {
      fb.classList.add("hidden");
    }

    $("btn-prev").disabled = state.currentIndex === 0;
    $("btn-next").textContent =
      state.currentIndex === total - 1 ? "Selesai & Lihat Hasil →" : "Selanjutnya →";

    const answeredTotal = Object.keys(state.answers).length;
    $("btn-finish-early").classList.toggle(
      "hidden",
      !(answeredTotal === total && state.currentIndex < total - 1)
    );

    // Number navigator grid
    $("q-grid").innerHTML = state.questions
      .map((_, i) => {
        const a = state.answers[i];
        const cls = ["q-num-btn"];
        if (i === state.currentIndex) cls.push("current");
        if (a) cls.push(a.isCorrect ? "ok" : "err");
        return `<button type="button" class="${cls.join(" ")}" data-jump="${i}">${i + 1}</button>`;
      })
      .join("");
  }

  function handleSelectOption(optIdx) {
    if (state.answers[state.currentIndex]) return;
    const item = state.questions[state.currentIndex];
    state.answers[state.currentIndex] = {
      chosen: optIdx,
      isCorrect: optIdx === item.correctIndex
    };
    renderQuestion();
  }

  function requestFinishQuiz() {
    const unanswered = state.questions.length - Object.keys(state.answers).length;
    if (unanswered > 0) {
      openConfirm(
        "Masih Ada Soal Belum Dijawab",
        `Ada ${unanswered} soal yang belum Anda jawab dan akan dihitung salah. Yakin ingin menyelesaikan sesi ini sekarang?`,
        () => {
          closeConfirm();
          renderResults();
        }
      );
    } else {
      renderResults();
    }
  }

  // ==================== RESULTS ====================
  function renderResults() {
    stopTimer();
    const total = state.questions.length;
    let correct = 0;
    const wrongQuestions = [];
    const modStats = {};

    state.questions.forEach((item, idx) => {
      const q = item.raw;
      if (!modStats[q.modul]) {
        modStats[q.modul] = {
          modul: q.modul,
          title: q.modulTitle || getModuleTitle(q.modul),
          total: 0,
          correct: 0
        };
      }
      modStats[q.modul].total++;
      const a = state.answers[idx];
      if (a && a.isCorrect) {
        correct++;
        modStats[q.modul].correct++;
      } else {
        wrongQuestions.push(q);
      }
    });

    const wrong = total - correct;
    const score = total > 0 ? Math.round((correct / total) * 100) : 0;

    if (!state.isWrongRetry) {
      if (persisted.bestScore === null || score > persisted.bestScore) {
        persisted.bestScore = score;
      }
      persisted.history.unshift({
        scope:
          state.selectedModule === "all"
            ? `Modul 1–${SUBJECT.modules.length}`
            : `Modul ${state.selectedModule}`,
        total,
        correct,
        score,
        date: new Date().toLocaleString("id-ID", {
          day: "2-digit",
          month: "short",
          hour: "2-digit",
          minute: "2-digit"
        })
      });
      persisted.history = persisted.history.slice(0, 5);
      savePersisted();
    }

    let gradeLabel, pillCls, title, desc, ringColor;
    if (score >= 90) {
      gradeLabel = "Baik Sekali (≥90%)";
      pillCls = "pill-success";
      title = "Penguasaan Sangat Baik!";
      desc = "Anda sangat siap menghadapi UAS mata kuliah ini. Pertahankan konsistensi!";
      ringColor = "#059669";
    } else if (score >= 80) {
      gradeLabel = "Baik • Lulus UT (80–89%)";
      pillCls = "pill-success";
      title = "Melampaui Target Minimal UT";
      desc = "Anda sudah melampaui standar penguasaan 80% BMP UT. Tinjau sedikit soal yang keliru.";
      ringColor = "#2563eb";
    } else if (score >= 70) {
      gradeLabel = "Cukup (70–79%)";
      pillCls = "pill-warn";
      title = "Hampir Mencapai Target 80%";
      desc = "Pelajari pembahasan modul yang nilainya masih rendah lalu latih soal yang salah.";
      ringColor = "#d97706";
    } else {
      gradeLabel = "Perlu Latihan Lagi (<70%)";
      pillCls = "pill-danger";
      title = "Perlu Penguatan Materi";
      desc = "Gunakan tombol 'Latih Soal Salah' untuk mengulang soal-soal yang belum tepat.";
      ringColor = "#e11d48";
    }

    $("res-score").textContent = score;
    $("res-grade-pill").className = `pill ${pillCls}`;
    $("res-grade-pill").textContent = gradeLabel;
    $("res-title").textContent = title;
    $("res-desc").textContent = desc;

    const pool = getPool(state.selectedModule);
    const poolIds = new Set(pool.map((q) => q.id));
    const unseenLeft = pool.length - persisted.seenIds.filter((id) => poolIds.has(id)).length;
    $("res-cycle-summary").textContent = `${state.sessionMeta.modeLabel} • Sisa belum keluar di siklus ini: ${unseenLeft}/${pool.length}`;

    $("res-total").textContent = total;
    $("res-correct").textContent = correct;
    $("res-wrong").textContent = wrong;
    $("res-time").textContent = formatTime(state.elapsedSeconds);

    const ring = $("res-ring");
    const circ = 2 * Math.PI * 50;
    ring.style.stroke = ringColor;
    ring.style.strokeDashoffset = circ;
    setTimeout(() => {
      ring.style.strokeDashoffset = circ - (score / 100) * circ;
    }, 50);

    const retryWrongBtn = $("btn-retry-wrong");
    if (wrongQuestions.length > 0) {
      retryWrongBtn.classList.remove("hidden");
      retryWrongBtn.textContent = `Latih ${wrongQuestions.length} Soal yang Salah`;
      retryWrongBtn.onclick = () => startQuiz(wrongQuestions);
    } else {
      retryWrongBtn.classList.add("hidden");
    }

    // Breakdown per modul
    const modKeys = Object.keys(modStats).map(Number).sort((a, b) => a - b);
    $("res-breakdown-card").classList.toggle("hidden", modKeys.length <= 1);
    $("res-breakdown-list").innerHTML = modKeys
      .map((k) => {
        const st = modStats[k];
        const pct = Math.round((st.correct / st.total) * 100);
        const cls = pct >= 80 ? "ok" : pct >= 70 ? "warn" : "err";
        return `
          <div class="breakdown-row">
            <div class="breakdown-meta">
              <span>Modul ${st.modul}: ${escapeHtml(st.title)}</span>
              <span>${st.correct}/${st.total} (${pct}%)</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${cls}" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    state.reviewFilter = wrongQuestions.length > 0 ? "wrong" : "all";
    renderReviewList();
    switchScreen("result");
  }

  function renderReviewList() {
    document.querySelectorAll("[data-rev-filter]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.revFilter === state.reviewFilter);
    });

    const rows = state.questions
      .map((item, idx) => ({ item, idx, ans: state.answers[idx] || null }))
      .filter(({ ans }) => {
        const ok = Boolean(ans && ans.isCorrect);
        if (state.reviewFilter === "wrong") return !ok;
        if (state.reviewFilter === "correct") return ok;
        return true;
      });

    if (rows.length === 0) {
      $("res-review-list").innerHTML =
        `<p class="config-sub" style="text-align:center;padding:24px 0;">Tidak ada soal pada filter ulasan ini.</p>`;
      return;
    }

    $("res-review-list").innerHTML = rows
      .map(({ item, idx, ans }) => {
        const q = item.raw;
        const ok = Boolean(ans && ans.isCorrect);
        const userText = ans
          ? `${LETTERS[ans.chosen]}. ${formatContent(item.options[ans.chosen])}`
          : "Tidak dijawab";
        const keyText = `${LETTERS[item.correctIndex]}. ${formatContent(item.options[item.correctIndex])}`;

        return `
          <div class="review-item ${ok ? "ok" : "err"}">
            <div class="q-meta-row" style="margin-bottom:4px;">
              <span class="config-sub"><strong>Soal #${idx + 1}</strong> • Modul ${q.modul} (${escapeHtml(q.label)})</span>
              <span class="pill ${ok ? "pill-success" : "pill-danger"}">${ok ? "✓ Benar" : "✕ Salah"}</span>
            </div>
            <p class="review-q">${formatContent(q.q)}</p>
            <div class="review-ans ${ok ? "ok" : "err"}">
              <strong>Jawabanmu:</strong> ${userText}
            </div>
            ${
              !ok
                ? `<div class="review-ans ok"><strong>Kunci Jawaban:</strong> ${keyText}</div>`
                : ""
            }
            <p class="feedback-exp"><strong>Pembahasan:</strong> ${formatContent(q.explanation || "")}</p>
            ${q.note ? `<p class="feedback-note">Catatan BMP: ${escapeHtml(q.note)}</p>` : ""}
          </div>
        `;
      })
      .join("");
  }

  // ==================== MODAL ====================
  function openConfirm(title, msg, onOk) {
    $("modal-title").textContent = title;
    $("modal-msg").textContent = msg;
    modalConfirmCallback = onOk;
    $("confirm-modal").classList.remove("hidden");
  }

  function closeConfirm() {
    $("confirm-modal").classList.add("hidden");
    modalConfirmCallback = null;
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    $("package-grid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pkg]");
      if (!btn || btn.disabled) return;
      const val = btn.dataset.pkg;
      state.selectedCount = val === "all" ? "all" : Number(val);
      renderMenu();
    });

    $("comp-grid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-comp]");
      if (!btn || btn.disabled) return;
      state.composition = btn.dataset.comp;
      renderMenu();
    });

    $("select-module").addEventListener("change", (e) => {
      state.selectedModule = e.target.value;
      renderMenu();
    });

    $("opt-shuffle-q").addEventListener("change", (e) => {
      state.shuffleQuestions = e.target.checked;
      renderMenu();
    });

    $("opt-shuffle-opts").addEventListener("change", (e) => {
      state.shuffleOptions = e.target.checked;
    });

    $("opt-timer").addEventListener("change", (e) => {
      state.showTimer = e.target.checked;
    });

    $("btn-reset-cycle").addEventListener("click", () => {
      openConfirm(
        `Reset Siklus ${SUBJECT.code}?`,
        "Riwayat soal yang sudah pernah keluar pada mata kuliah ini akan direset agar seluruh bank soal kembali berstatus belum keluar.",
        () => {
          persisted.seenIds = [];
          persisted.lastSessionIds = [];
          persisted.sessionCount = 0;
          savePersisted();
          closeConfirm();
          renderMenu();
        }
      );
    });

    $("btn-clear-history").addEventListener("click", () => {
      persisted.history = [];
      savePersisted();
      renderMenu();
    });

    $("btn-start-quiz").addEventListener("click", () => startQuiz());

    $("btn-header-home").addEventListener("click", () => {
      if (state.screen === "quiz") {
        openConfirm(
          "Kembali ke Beranda Mapel?",
          "Progres latihan yang sedang berjalan akan dihentikan jika Anda kembali ke beranda mapel.",
          () => {
            closeConfirm();
            stopTimer();
            switchScreen("menu");
          }
        );
      } else {
        stopTimer();
        switchScreen("menu");
      }
    });

    $("btn-toggle-grid").addEventListener("click", () => {
      $("q-grid-panel").classList.toggle("hidden");
    });

    $("q-grid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-jump]");
      if (!btn) return;
      state.currentIndex = Number(btn.dataset.jump);
      renderQuestion();
    });

    $("q-options").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-opt]");
      if (!btn || btn.disabled) return;
      handleSelectOption(Number(btn.dataset.opt));
    });

    $("btn-prev").addEventListener("click", () => {
      if (state.currentIndex > 0) {
        state.currentIndex--;
        renderQuestion();
      }
    });

    $("btn-next").addEventListener("click", () => {
      if (state.currentIndex < state.questions.length - 1) {
        state.currentIndex++;
        renderQuestion();
      } else {
        requestFinishQuiz();
      }
    });

    $("btn-finish-early").addEventListener("click", requestFinishQuiz);
    $("btn-retry-next").addEventListener("click", () => startQuiz());
    $("btn-back-menu").addEventListener("click", () => switchScreen("menu"));

    document.querySelectorAll("[data-rev-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.reviewFilter = btn.dataset.revFilter;
        renderReviewList();
      });
    });

    $("modal-cancel").addEventListener("click", closeConfirm);
    $("modal-ok").addEventListener("click", () => {
      if (modalConfirmCallback) modalConfirmCallback();
    });
    $("confirm-modal").addEventListener("click", (e) => {
      if (e.target === $("confirm-modal")) closeConfirm();
    });

    document.addEventListener("keydown", (e) => {
      if (state.screen !== "quiz") return;
      if (!$("confirm-modal").classList.contains("hidden")) {
        if (e.key === "Escape") closeConfirm();
        return;
      }
      const key = e.key.toUpperCase();
      const map = { A: 0, B: 1, C: 2, D: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
      if (!state.answers[state.currentIndex] && Object.prototype.hasOwnProperty.call(map, key)) {
        handleSelectOption(map[key]);
      } else if (e.key === "Enter" || e.key === "ArrowRight") {
        e.preventDefault();
        $("btn-next").click();
      } else if (e.key === "ArrowLeft" && state.currentIndex > 0) {
        e.preventDefault();
        $("btn-prev").click();
      }
    });
  }

  // ==================== INIT ====================
  buildShell();
  populateModuleDropdown();
  bindEvents();
  renderMenu();
})();
