/* =========================================================================
   THANK YOU LETTERS — INTERACTIVE ENGINE
   - Populates cover & 25 slides from data.js
   - Attempts immediate audio autoplay on load + unlocks on first tap
   - Slide navigation: buttons, keyboard arrows, mobile swipe, URL hash
   - Searchable "Cari Nama" modal to jump straight to any slide
   ========================================================================= */

(() => {
  "use strict";

  const cfg = window.SITE_CONFIG || (typeof SITE_CONFIG !== "undefined" ? SITE_CONFIG : null);
  const peopleList = window.PEOPLE || (typeof PEOPLE !== "undefined" ? PEOPLE : []);
  if (!cfg || !peopleList.length) return;

  const $ = (s, r = document) => r.querySelector(s);
  const esc = (str) =>
    String(str ?? "").replace(/[&<>"']/g, (m) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[m]));

  const slugify = (str) =>
    String(str ?? "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  /* ---------------- Reusable Inline SVG Art ---------------- */
  const SVG_DOODLE = `
    <svg class="slide-doodle" viewBox="0 0 160 120" fill="none" aria-hidden="true">
      <path d="M12,18 C48,-4 76,22 64,46 C52,70 16,58 26,38 C36,18 96,8 128,38 C142,52 132,76 112,72"
            stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M18,74 C36,68 44,88 30,96 C16,104 4,88 18,74 Z" stroke="currentColor" stroke-width="1"/>
      <circle cx="88" cy="22" r="2.2" fill="currentColor" opacity="0.6"/>
      <circle cx="118" cy="54" r="1.8" fill="currentColor" opacity="0.5"/>
      <path d="M36,52 l4,-10 l4,10 l10,4 l-10,4 l-4,10 l-4,-10 l-10,-4 z" fill="#2c2427" opacity="0.85" transform="scale(0.55) translate(32, 46)"/>
    </svg>`;

  const SVG_KEY = (text) => `
    <svg class="key-charm" viewBox="0 0 80 110" aria-hidden="true">
      <defs>
        <linearGradient id="silverGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f7f7f7"/>
          <stop offset="45%" stop-color="#cfcfd2"/>
          <stop offset="100%" stop-color="#9e9fa3"/>
        </linearGradient>
      </defs>
      <path d="M40,46 C36,42 16,29 16,18 C16,9 24,5 31,5 C36,5 38,8 40,12 C42,8 44,5 49,5 C56,5 64,9 64,18 C64,29 44,42 40,46 Z"
            fill="url(#silverGrad)" stroke="#88898e" stroke-width="1.2"/>
      <rect x="37" y="45" width="6" height="52" rx="2" fill="url(#silverGrad)" stroke="#88898e" stroke-width="1"/>
      <rect x="43" y="76" width="12" height="5" rx="1.2" fill="url(#silverGrad)" stroke="#88898e" stroke-width="0.8"/>
      <rect x="43" y="86" width="9" height="5" rx="1.2" fill="url(#silverGrad)" stroke="#88898e" stroke-width="0.8"/>
      <text x="40" y="23" text-anchor="middle" font-size="6.4" font-family="DM Sans, sans-serif" fill="#464548" font-weight="600">
        ${esc(String(text || "always")).slice(0, 12)}
      </text>
    </svg>`;

  const SVG_PHONE = `
    <svg class="pink-phone" viewBox="0 0 90 190" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="hotPinkPhone" x1="0" y1="0" x2="1" y2="0.8">
          <stop offset="0%" stop-color="#ff8bbd"/>
          <stop offset="38%" stop-color="#f23c86"/>
          <stop offset="100%" stop-color="#c41f64"/>
        </linearGradient>
      </defs>
      <!-- Coiled hanging cord -->
      <path d="M46,0 C40,8 52,14 44,22 C36,30 50,36 42,44 C34,52 48,58 40,66 C32,74 44,80 38,88 C33,94 37,98 37,102"
            stroke="#e05c93" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Handset -->
      <g transform="rotate(-14 44 134)">
        <path d="M42,96 C54,96 60,104 58,116 C56,125 50,126 44,126 C40,126 38,130 38,138 C38,146 40,150 44,150 C50,150 56,151 58,160 C60,172 54,180 42,180 C30,180 22,166 22,138 C22,110 30,96 42,96 Z"
              fill="url(#hotPinkPhone)" stroke="#a81b56" stroke-width="1"/>
        <!-- Gloss highlights -->
        <path d="M35,107 C30,118 29,134 31,152" stroke="rgba(255,255,255,0.58)" stroke-width="3.2" stroke-linecap="round"/>
        <ellipse cx="47" cy="112" rx="4" ry="7" fill="rgba(255,255,255,0.28)"/>
        <ellipse cx="47" cy="164" rx="4" ry="7" fill="rgba(255,255,255,0.25)"/>
      </g>
    </svg>`;

  const SVG_COFFEE_CUP = `
    <svg class="from-postcard__cup" viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="40" cy="40" r="34" fill="#f3eee8" stroke="#dfd5cb" stroke-width="2"/>
      <ellipse cx="70" cy="42" rx="6" ry="4" fill="#f3eee8" stroke="#dfd5cb" stroke-width="1.6"/>
      <circle cx="40" cy="40" r="24" fill="#8d6247"/>
      <circle cx="40" cy="40" r="22" fill="#a27556"/>
      <!-- Latte art heart swirl -->
      <path d="M40,51 C35,46 27,40 27,33 C27,28 31,25 35,25 C38,25 39,27 40,29 C41,27 42,25 45,25 C49,25 53,28 53,33 C53,40 45,46 40,51 Z"
            fill="#f4ebe1" opacity="0.88"/>
      <path d="M35,34 Q40,38 45,34" fill="none" stroke="#9e7152" stroke-width="1.4" opacity="0.45"/>
      <circle cx="33" cy="31" r="2" fill="#fff" opacity="0.4"/>
    </svg>`;

  /* ---------------- Hydrate Cover ---------------- */
  document.title = cfg.pageTitle || document.title;
  const c = cfg.cover || {};
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el && val != null) el.textContent = val;
  };
  setText("coverPinkTop", c.pinkCardScriptTop);
  setText("coverPinkBottom", c.pinkCardScriptBottom);
  setText("coverPinkBy", c.pinkCardBy);
  setText("coverTinyNote", c.pinkCardTinyNote);
  setText("coverToLabel", c.toLabel);
  setText("coverRecipient", c.recipientScript);
  setText("coverLeftTop", c.leftTinyTop);
  setText("coverLeftBottom", c.leftTinyBottom);
  setText("coverRightMsg", c.rightMessage);
  setText("coverRibbonLeft", c.ribbonLeft);
  setText("coverRibbonRight", c.ribbonRight);
  setText("capTL", c.heartCaptionTopLeft);
  setText("capTR", c.heartCaptionTopRight);
  setText("capBL", c.heartCaptionBottomLeft);
  setText("capBR", c.heartCaptionBottomRight);
  setText("coverCtaLabel", c.ctaLabel);

  const coverTopImg = $("#coverTopImg");
  if (coverTopImg && c.topPhoto) coverTopImg.src = c.topPhoto;
  const coverHeartImg = $("#coverHeartImg");
  if (coverHeartImg && c.heartPhoto) coverHeartImg.src = c.heartPhoto;

  /* ---------------- Elements & State ---------------- */
  const coverScreen = $("#coverScreen");
  const slidesScreen = $("#slidesScreen");
  const deckStage = $("#deckStage");
  const deckViewport = $("#deckViewport");
  const slideCounter = $("#slideCounter");
  const prevBtn = $("#prevBtn");
  const nextBtn = $("#nextBtn");
  const openIndexBtn = $("#openIndexBtn");
  const indexModal = $("#indexModal");
  const nameSearchInput = $("#nameSearchInput");
  const nameIndexList = $("#nameIndexList");

  const hasClosing = Boolean(cfg.slide && cfg.slide.showClosingSlide);
  const totalSlides = peopleList.length + (hasClosing ? 1 : 0);
  let activeScreen = "cover"; // "cover" | "slides"
  let currentIndex = 0;

  /* ---------------- Audio Player (Autoplay + First-Tap Unlock) ---------------- */
  const Music = (() => {
    const widget = $("#musicWidget");
    const audio = $("#bgAudio");
    const toggleBtn = $("#musicToggle");
    const titleEl = $("#musicTitle");
    const hintEl = $("#musicHint");
    const volEl = $("#musicVolume");
    const m = cfg.music || {};

    let unlocked = false;
    let fileMissing = false;

    const loopStart = () => Number(m.loopStart) || 0;
    const loopEnd = () => Number(m.loopEnd) || 0;

    try {
      const saved = parseFloat(localStorage.getItem("tyl-volume"));
      const initVol = Number.isFinite(saved) ? saved : (Number(m.volume) || 0.65);
      volEl.value = initVol;
      audio.volume = initVol;
    } catch {
      audio.volume = Number(m.volume) || 0.65;
    }

    titleEl.textContent = m.title || "Background Song";

    if (!m.src) {
      fileMissing = true;
      widget.dataset.state = "missing";
      hintEl.textContent = "taruh mp3 di audio/music.mp3";
    } else {
      audio.src = m.src;
    }

    function guardLoop() {
      if (loopEnd() > loopStart() && audio.currentTime >= loopEnd()) {
        audio.currentTime = loopStart();
      }
      if (!audio.paused) requestAnimationFrame(guardLoop);
    }

    function setPlayingUI() {
      widget.dataset.state = "playing";
      hintEl.textContent = "now playing";
      toggleBtn.setAttribute("aria-label", "Jeda musik");
      unlocked = true;
      guardLoop();
    }

    function setPausedUI(state = "paused") {
      if (fileMissing) return;
      widget.dataset.state = state;
      hintEl.textContent = state === "blocked" ? "tap layar untuk mulai lagu" : "paused";
      toggleBtn.setAttribute("aria-label", "Putar musik");
    }

    audio.addEventListener("play", setPlayingUI);
    audio.addEventListener("pause", () => {
      if (unlocked) setPausedUI("paused");
    });
    audio.addEventListener("ended", () => {
      audio.currentTime = loopStart();
      audio.play().catch(() => {});
    });
    audio.addEventListener("error", () => {
      fileMissing = true;
      widget.dataset.state = "missing";
      hintEl.textContent = "taruh lagu di audio/music.mp3";
    });

    function tryPlay({ fromGesture = false } = {}) {
      if (fileMissing) return;
      if (audio.currentTime < loopStart()) audio.currentTime = loopStart();
      const promise = audio.play();
      if (promise && typeof promise.then === "function") {
        promise
          .then(() => {
            setPlayingUI();
          })
          .catch(() => {
            if (!fromGesture) {
              setPausedUI("blocked");
              armGestureUnlock();
            }
          });
      }
    }

    let gestureArmed = false;
    function onFirstGesture(e) {
      // Avoid stealing pause intent if user specifically clicks the toggle while already playing
      if (e.target && e.target.closest("#musicToggle")) return;
      disarmGestureUnlock();
      if (audio.paused && !fileMissing) tryPlay({ fromGesture: true });
    }

    function armGestureUnlock() {
      if (gestureArmed) return;
      gestureArmed = true;
      document.addEventListener("pointerdown", onFirstGesture, { passive: true });
      document.addEventListener("keydown", onFirstGesture, { passive: true });
    }

    function disarmGestureUnlock() {
      if (!gestureArmed) return;
      gestureArmed = false;
      document.removeEventListener("pointerdown", onFirstGesture);
      document.removeEventListener("keydown", onFirstGesture);
    }

    toggleBtn.addEventListener("click", () => {
      if (fileMissing) return;
      disarmGestureUnlock();
      if (audio.paused) {
        tryPlay({ fromGesture: true });
      } else {
        unlocked = true;
        audio.pause();
      }
    });

    volEl.addEventListener("input", () => {
      audio.volume = Number(volEl.value);
      try { localStorage.setItem("tyl-volume", String(volEl.value)); } catch {}
    });

    // Attempt autoplay immediately on HTML open!
    if (m.autoplay !== false && !fileMissing) {
      tryPlay({ fromGesture: false });
    }

    return { tryPlay };
  })();

  /* ---------------- Slide Rendering ---------------- */
  function buildPhotoHtml(person) {
    if (person.photo) {
      return `<img src="${esc(person.photo)}" alt="Photo of ${esc(person.name)}" loading="lazy" onerror="this.replaceWith(document.createTextNode(''))">`;
    }
    const init = (person.name || "?").trim().charAt(0).toUpperCase();
    return `
      <div class="photo-placeholder">
        <span class="photo-placeholder__init">${esc(init)}</span>
        <span class="photo-placeholder__sub">photo slot · ${esc(person.name)}</span>
      </div>`;
  }

  function buildMiniHtml(person) {
    if (person.miniPhoto) {
      return `<img src="${esc(person.miniPhoto)}" alt="" loading="lazy">`;
    }
    return `
      <div class="mini-keepsake">
        <span class="mini-keepsake__heart">♡</span>
        <span class="mini-keepsake__text">${esc(person.name)}</span>
      </div>`;
  }

  function renderSlide(idx, direction = "none") {
    const dirClass =
      direction === "next" ? "is-from-right" :
      direction === "prev" ? "is-from-left" : "";

    const s = cfg.slide || {};

    // Closing slide after last person
    if (hasClosing && idx === peopleList.length) {
      deckStage.innerHTML = `
        <article class="scrap-slide closing-slide ${dirClass}" aria-label="Closing">
          ${SVG_DOODLE}
          <div class="closing-photo">
            <img src="${esc(c.heartPhoto || "photos/cover-heart.jpg")}" alt="">
          </div>
          <h2 class="closing-title">${esc(s.closingTitle || "Thank you, always ♡")}</h2>
          <p class="closing-msg">${esc(s.closingMessage || "")}</p>
          <div class="closing-actions">
            <button class="closing-btn closing-btn--primary" type="button" id="closingToCover">← Back to Cover</button>
            <button class="closing-btn closing-btn--ghost" type="button" id="closingOpenIndex">View Friends List</button>
          </div>
        </article>`;

      $("#closingToCover").addEventListener("click", goToCover);
      $("#closingOpenIndex").addEventListener("click", openModal);
    } else {
      const p = peopleList[idx];
      const numLabel = `${String(idx + 1).padStart(2, "0")} / ${String(peopleList.length).padStart(2, "0")}`;
      const fromLine2 = p.from || s.fromLine2 || "";

      deckStage.innerHTML = `
        <article class="scrap-slide ${dirClass}" aria-label="Ucapan untuk ${esc(p.name)}">
          ${SVG_DOODLE}

          <div class="slide-top">
            <div class="lace-photo-wrap">
              ${SVG_KEY(s.keyText)}
              <div class="lace-photo-border">
                <div class="lace-photo-mat">
                  <div class="lace-photo-frame">
                    ${buildPhotoHtml(p)}
                  </div>
                </div>
              </div>
            </div>
            <div class="slide-title" aria-hidden="true">
              <span>${esc(s.titleLine1 || "Thank You")}</span>
              <span class="slide-title__l2">${esc(s.titleLine2 || "Letter")}</span>
            </div>
          </div>

          <div class="slide-middle">
            ${SVG_PHONE}
            <span class="tiny-heart tiny-heart--a" aria-hidden="true">♥</span>
            <span class="tiny-heart tiny-heart--b" aria-hidden="true">♥</span>
            <span class="tiny-heart tiny-heart--c" aria-hidden="true">♥</span>
            <span class="tiny-heart tiny-heart--d" aria-hidden="true">♥</span>

            <div class="note-card">
              <span class="note-card__badge">${numLabel}</span>
              <h2 class="note-card__dear">Dear, ${esc(p.name)}</h2>
              <p class="note-card__msg">${esc(p.message)}</p>
            </div>
          </div>

          <div class="slide-bottom">
            <div class="mini-oval-wrap">
              <div class="mini-oval-frame">${buildMiniHtml(p)}</div>
              <span class="mini-ribbon-tag">${esc(s.bottomRibbonText || "To know you is a gift")}</span>
            </div>

            <div class="bottom-right">
              <div class="heart-stamp">${esc(s.stampText || "thank you for being you")}</div>
              <div class="from-postcard">
                <div class="from-postcard__text">
                  ${esc(s.fromLine1 || "From :")}
                  <span class="fp-name">${esc(fromLine2)}</span>
                  ${esc(s.fromLine3 || "")}
                </div>
                ${SVG_COFFEE_CUP}
              </div>
            </div>
          </div>
        </article>`;
    }

    // Update counter & buttons
    slideCounter.textContent =
      hasClosing && idx === peopleList.length
        ? "Closing"
        : `${idx + 1} / ${peopleList.length}`;
    prevBtn.disabled = idx === 0;
    nextBtn.disabled = idx >= totalSlides - 1;
    updateHash();
  }

  /* ---------------- Screen Switching & Navigation ---------------- */
  function updateHash() {
    if (activeScreen === "cover") {
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
      return;
    }
    const target =
      hasClosing && currentIndex === peopleList.length
        ? "#closing"
        : `#${slugify(peopleList[currentIndex].name) || `slide-${currentIndex + 1}`}`;
    if (location.hash !== target) history.replaceState(null, "", target);
  }

  function goToCover() {
    activeScreen = "cover";
    coverScreen.hidden = false;
    slidesScreen.hidden = true;
    document.body.classList.add("view-cover");
    document.body.classList.remove("view-slides");
    window.scrollTo({ top: 0, behavior: "instant" });
    updateHash();
  }

  function goToSlide(idx, direction = "none") {
    const clamped = Math.max(0, Math.min(totalSlides - 1, idx));
    if (activeScreen !== "slides") {
      activeScreen = "slides";
      coverScreen.hidden = true;
      slidesScreen.hidden = false;
      document.body.classList.remove("view-cover");
      document.body.classList.add("view-slides");
    }
    currentIndex = clamped;
    renderSlide(currentIndex, direction);
    window.scrollTo({ top: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    Music.tryPlay({ fromGesture: true });
  }

  $("#openLettersBtn").addEventListener("click", () => goToSlide(0, "next"));
  $("#openFromHeart").addEventListener("click", () => goToSlide(0, "next"));
  $("#backToCoverBtn").addEventListener("click", goToCover);
  prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1, "prev"));
  nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1, "next"));

  // Keyboard arrows
  document.addEventListener("keydown", (e) => {
    if (activeScreen !== "slides") return;
    if (!indexModal.hidden) {
      if (e.key === "Escape") closeModal();
      return;
    }
    if (e.key === "ArrowRight") goToSlide(currentIndex + 1, "next");
    if (e.key === "ArrowLeft") goToSlide(currentIndex - 1, "prev");
  });

  // Mobile swipe left/right
  let touchStartX = 0;
  let touchStartY = 0;
  deckViewport.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
  }, { passive: true });
  deckViewport.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      if (dx < 0 && currentIndex < totalSlides - 1) goToSlide(currentIndex + 1, "next");
      if (dx > 0 && currentIndex > 0) goToSlide(currentIndex - 1, "prev");
    }
  }, { passive: true });

  /* ---------------- Search / Index Modal ---------------- */
  function renderIndexList(query = "") {
    const q = query.trim().toLowerCase();
    const matches = peopleList
      .map((p, i) => ({ ...p, index: i }))
      .filter((p) => !q || p.name.toLowerCase().includes(q) || String(p.index + 1).includes(q));

    if (!matches.length) {
      nameIndexList.innerHTML = `<p class="index-empty">Tidak ada nama yang cocok ♡</p>`;
      return;
    }

    nameIndexList.innerHTML = matches
      .map(
        (p) => `
        <button class="index-item ${p.index === currentIndex ? "is-current" : ""}"
                type="button" role="listitem" data-jump="${p.index}">
          <span class="index-item__num">${String(p.index + 1).padStart(2, "0")}</span>
          <span class="index-item__name">${esc(p.name)}</span>
        </button>`
      )
      .join("");
  }

  function openModal() {
    indexModal.hidden = false;
    nameSearchInput.value = "";
    renderIndexList("");
    setTimeout(() => nameSearchInput.focus({ preventScroll: true }), 40);
  }

  function closeModal() {
    indexModal.hidden = true;
  }

  openIndexBtn.addEventListener("click", openModal);
  indexModal.addEventListener("click", (e) => {
    if (e.target.closest("[data-close-modal]")) closeModal();
    const jump = e.target.closest("[data-jump]");
    if (jump) {
      const target = Number(jump.dataset.jump);
      const dir = target > currentIndex ? "next" : target < currentIndex ? "prev" : "none";
      closeModal();
      goToSlide(target, dir);
    }
  });
  nameSearchInput.addEventListener("input", (e) => renderIndexList(e.target.value));

  /* ---------------- Deep-link Hash on Initial Load ---------------- */
  function resolveInitialHash() {
    const raw = location.hash.slice(1).trim().toLowerCase();
    if (!raw) return;
    if (raw === "closing" && hasClosing) {
      goToSlide(peopleList.length, "none");
      return;
    }
    const slideMatch = raw.match(/^slide-(\d+)$/);
    if (slideMatch) {
      const n = Number(slideMatch[1]) - 1;
      if (n >= 0 && n < peopleList.length) {
        goToSlide(n, "none");
        return;
      }
    }
    const found = peopleList.findIndex((p) => slugify(p.name) === raw);
    if (found >= 0) goToSlide(found, "none");
  }

  resolveInitialHash();
})();
