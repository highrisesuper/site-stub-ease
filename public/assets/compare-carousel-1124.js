/**
 * compare-carousel.js
 * Before/After carousel slider with draggable divider.
 * Pairs cycle automatically; each pair can have image or video on either side.
 * Auto-advances every INTERVAL ms. Pauses on user interaction, resumes after.
 * 2026-12-14: a slide with a video stays up until its video has played all the
 * way through, and the video always starts from the beginning when the slide comes up.
 */

(function () {
  'use strict';

  const INTERVAL   = 5000;   // ms between auto-advances
  const RESUME_MS  = 8000;   // ms after user interaction before resuming auto
  const DEFAULT_POS = 42;    // default divider position (% from left)

  const PAIRS = [
    {
      label:    'PAIR 1 OF 4',
      badLabel: 'THE PROBLEM',
      badCaption: 'Riverview — hundreds of open Stub-Ups on an active working deck. Every Stub-Up a trip hazard and an impalement risk.',
      badType:  'img',
      badSrc:   '/images/working-deck-stub-ups-riverview-cropped.jpg',
      goodLabel:  'THE SOLUTION',
      goodCaption: 'The power trowel runs over the Stub-EASE II™ Convex Cap. The four antennas lay flat and spring right back up. The raceway stays protected the entire time.',
      goodType: 'video',
      goodSrc:  '/videos/SEII-Tassel-Flexing-Video.mp4',
      goodPoster: '/images/seii-talons-finished-slab.jpg',
    },
    {
      label:    'PAIR 2 OF 4',
      badLabel: 'THE HAZARD',
      badCaption: 'Traffic cones placed over every Stub-Up on an active floor — the industry\'s own admission that each one is dangerous.',
      badType:  'img',
      badSrc:   '/images/nma-stub-ups-orange-cones.jpg',
      goodLabel:  'THE RESULT',
      goodCaption: 'South Boulevard Shores — 200 planned Stub-Up locations. Zero protrusions above the finished working walking surface.',
      goodType: 'img',
      goodSrc:  '/images/open-slab-with-200-stub-ups.jpg',
    },
    {
      label:    'PAIR 3 OF 4',
      badLabel: 'REWORK',
      badCaption: 'A Stub-Up crushed flat in the slab, red paint marking the damage. Now it’s chipping concrete, de-burring and splicing the raceway to save it.',
      badType:  'img',
      badSrc:   '/images/damaged-conduit-red-spray-cropped.jpg',
      goodLabel:  'PROTECTED',
      goodCaption: 'After the finish, only the orange antennas show at grade. Every raceway is intact underneath and ready to extend when you rough-in the walls. No rework.',
      goodType: 'img',
      goodSrc:  '/images/seii-talons-finished-slab.jpg',
    },
    {
      label:    'PAIR 4 OF 4',
      badLabel: 'INSTALLED',
      badCaption: 'Stub-EASE II™ set to slab elevation and fastened to the deck, Convex Cap threaded on at the factory. One step and it is ready for concrete.',
      badType:  'img',
      badSrc:   '/images/hiw-rebar-deck-close-carousel.jpg',
      goodLabel:  'EXTRACTION',
      goodCaption: 'Spade bit in the guide strip, impact driver in reverse, and the Convex Cap comes out. The raceway is clean and open, ready to extend up the wall. No chipping, no de-burring, no splicing.',
      goodType: 'video',
      goodSrc:  '/videos/seii-extraction-mockup.mp4',
      goodPoster: '/images/seii-extraction-mockup-poster.jpg',
    },
  ];

  /* ─── DOM elements ─── */
  let container, clipEl, dividerEl, handleEl, dotsEl, badCaptionEl, goodCaptionEl,
      badLabelEl, goodLabelEl, pairLabelEl, badLabelClip, goodLabelClip;

  let currentPair  = 0;
  let divPos       = DEFAULT_POS; // % from left
  let isDragging   = false;
  let autoTimer    = null;
  let resumeTimer  = null;
  let activeVideo  = null;
  let autoOn       = false;

  /* ─── Build DOM ─── */
  function buildSlider() {
    container = document.getElementById('compare-carousel');
    if (!container || container.dataset.built) return;
    container.dataset.built = '1';

    container.innerHTML = `
      <div class="cc-stage" id="cc-stage" role="img" aria-label="Before and after comparison slider">
        <!-- BACK layer: GOOD (right side) -->
        <div class="cc-layer cc-good" id="cc-good"></div>
        <!-- FRONT layer: BAD (left side, clipped) -->
        <div class="cc-layer cc-bad"  id="cc-bad"></div>
        <!-- Divider -->
        <div class="cc-divider" id="cc-divider">
          <div class="cc-handle" id="cc-handle" aria-label="Drag to compare before and after" tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${DEFAULT_POS}">
            <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="18" cy="18" r="17" fill="#FE5000" stroke="#fff" stroke-width="2"/>
              <path d="M11 18l-4-4m4 4l-4 4m18-4l4-4m-4 4l4 4" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <line x1="18" y1="6" x2="18" y2="30" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
        </div>
        <!-- Labels overlaid on image sides -->
        <!-- 2026-11-24: each label sits in a full-stage wrapper clipped at the divider,
             so a label disappears together with its picture -->
        <div class="cc-label-clip cc-label-clip--bad"  id="cc-label-clip-bad"><div class="cc-side-label cc-bad-label"  id="cc-bad-label"></div></div>
        <div class="cc-label-clip cc-label-clip--good" id="cc-label-clip-good"><div class="cc-side-label cc-good-label" id="cc-good-label"></div></div>
      </div>

      <!-- Caption bar below stage -->
      <div class="cc-caption-bar">
        <div class="cc-caption cc-caption--bad"  id="cc-caption-bad"></div>
        <div class="cc-caption cc-caption--good" id="cc-caption-good"></div>
      </div>

      <!-- Dot navigation -->
      <div class="cc-dots" id="cc-dots" role="tablist" aria-label="Pair navigation"></div>

      <!-- Pair counter -->
      <div class="cc-pair-label" id="cc-pair-label"></div>
    `;

    clipEl        = container.querySelector('#cc-bad');
    dividerEl     = container.querySelector('#cc-divider');
    handleEl      = container.querySelector('#cc-handle');
    dotsEl        = container.querySelector('#cc-dots');
    badCaptionEl  = container.querySelector('#cc-caption-bad');
    goodCaptionEl = container.querySelector('#cc-caption-good');
    badLabelEl    = container.querySelector('#cc-bad-label');
    goodLabelEl   = container.querySelector('#cc-good-label');
    pairLabelEl   = container.querySelector('#cc-pair-label');
    badLabelClip  = container.querySelector('#cc-label-clip-bad');
    goodLabelClip = container.querySelector('#cc-label-clip-good');

    buildDots();
    loadPair(0, false);
    setDivider(DEFAULT_POS, false);
    bindEvents();
    startAuto();
  }

  function buildDots() {
    dotsEl.innerHTML = '';
    PAIRS.forEach((_, i) => {
      const btn = document.createElement('button');
      btn.className = 'cc-dot' + (i === 0 ? ' active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      btn.setAttribute('aria-label', `Pair ${i + 1} of ${PAIRS.length}`);
      btn.addEventListener('click', () => { pauseAuto(); goTo(i); scheduleResume(); });
      dotsEl.appendChild(btn);
    });
  }

  /* ─── Load a pair into the DOM ─── */
  function loadPair(idx, animate) {
    const pair = PAIRS[idx];
    const stage = container.querySelector('#cc-stage');

    // Stop previous video if any
    if (activeVideo) {
      activeVideo.pause();
      activeVideo.src = '';
      activeVideo = null;
    }

    // Build BAD side (front/clip layer)
    const badEl = container.querySelector('#cc-bad');
    const goodEl = container.querySelector('#cc-good');

    badEl.innerHTML  = makeSideHTML(pair, 'bad');
    goodEl.innerHTML = makeSideHTML(pair, 'good');

    // If good side is video, start playing
    const vid = goodEl.querySelector('video');
    if (vid) {
      vid.muted = true;
      vid.loop  = false;          // play once so we know when it has finished
      vid.playsInline = true;
      try { vid.currentTime = 0; } catch (e) {}
      vid.addEventListener('ended', () => {
        if (vid !== activeVideo) return;
        if (autoOn) { advance(); }
        else { vid.currentTime = 0; vid.play().catch(() => {}); } // user is on this slide: replay
      });
      vid.play().catch(() => {});
      activeVideo = vid;
    }

    // Update labels and captions
    badLabelEl.textContent  = pair.badLabel;
    goodLabelEl.textContent = pair.goodLabel;
    badCaptionEl.textContent  = pair.badCaption;
    goodCaptionEl.textContent = pair.goodCaption;
    pairLabelEl.textContent   = pair.label;

    // Update dots
    container.querySelectorAll('.cc-dot').forEach((d, i) => {
      d.classList.toggle('active', i === idx);
      d.setAttribute('aria-selected', i === idx ? 'true' : 'false');
    });

    // Animate pair transition
    if (animate) {
      stage.classList.add('cc-fade');
      setTimeout(() => stage.classList.remove('cc-fade'), 400);
    }

    // Reset divider to default on each new pair
    setDivider(DEFAULT_POS, animate);
    handleEl.setAttribute('aria-valuenow', DEFAULT_POS);

    currentPair = idx;
  }

  function makeSideHTML(pair, side) {
    const type = side === 'bad' ? pair.badType : pair.goodType;
    const src  = side === 'bad' ? pair.badSrc  : pair.goodSrc;
    const alt  = side === 'bad' ? pair.badCaption : pair.goodCaption;
    const poster = pair.goodPoster || '';

    if (type === 'video') {
      return `<video src="${src}#t=0" muted playsinline preload="auto" poster="${poster}"
                aria-label="${alt}" style="width:100%;height:100%;object-fit:cover;display:block;"></video>`;
    }
    return `<img src="${src}" alt="${alt}" style="width:100%;height:100%;object-fit:cover;display:block;" draggable="false">`;
  }

  /* ─── Divider positioning ─── */
  function setDivider(pct, animate) {
    divPos = Math.max(0, Math.min(100, pct)); // 2026-11-24: full 0-100 travel (was 5-95)
    if (animate) {
      dividerEl.style.transition = 'left 0.6s cubic-bezier(0.4,0,0.2,1)';
      clipEl.style.transition    = 'clip-path 0.6s cubic-bezier(0.4,0,0.2,1)';
      badLabelClip.style.transition  = 'clip-path 0.6s cubic-bezier(0.4,0,0.2,1)';
      goodLabelClip.style.transition = 'clip-path 0.6s cubic-bezier(0.4,0,0.2,1)';
      setTimeout(() => {
        dividerEl.style.transition = '';
        clipEl.style.transition    = '';
        badLabelClip.style.transition  = '';
        goodLabelClip.style.transition = '';
      }, 650);
    }
    dividerEl.style.left   = divPos + '%';
    clipEl.style.clipPath  = `inset(0 ${100 - divPos}% 0 0)`;
    // Labels are cut at the divider exactly like their pictures
    badLabelClip.style.clipPath  = `inset(0 ${100 - divPos}% 0 0)`;
    goodLabelClip.style.clipPath = `inset(0 0 0 ${divPos}%)`;
    // Keep the drag handle fully on screen at the far left/right
    const stageW = container.querySelector('#cc-stage').getBoundingClientRect().width || 0;
    const half = (handleEl.offsetWidth || 44) / 2;
    const px = stageW * divPos / 100;
    const hx = Math.max(half - px, 0) - Math.max(px - (stageW - half), 0);
    handleEl.style.setProperty('--hx', hx + 'px');
    handleEl.setAttribute('aria-valuenow', Math.round(divPos));
  }

  /* ─── Events ─── */
  function bindEvents() {
    const stage = container.querySelector('#cc-stage');
    if (!window.__ccBound) { window.__ccBound = true;
      window.addEventListener('mousemove', onDragMove);
      window.addEventListener('mouseup',   onDragEnd);
      window.addEventListener('touchmove',  onDragMove, { passive: false });
      window.addEventListener('touchend',   onDragEnd); }

    // Mouse drag
    stage.addEventListener('mousedown', onDragStart);

    // Touch drag
    stage.addEventListener('touchstart', onDragStart, { passive: true });

    // Keyboard on handle
    handleEl.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft')  { pauseAuto(); setDivider(divPos - 5); scheduleResume(); }
      if (e.key === 'ArrowRight') { pauseAuto(); setDivider(divPos + 5); scheduleResume(); }
    });
  }

  function getPct(e) {
    const stage = container.querySelector('#cc-stage');
    const rect  = stage.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    return ((clientX - rect.left) / rect.width) * 100;
  }

  function onDragStart(e) {
    isDragging = true;
    pauseAuto();
    setDivider(getPct(e));
  }
  function onDragMove(e) {
    if (!isDragging) return;
    if (e.cancelable) e.preventDefault();
    setDivider(getPct(e));
  }
  function onDragEnd() {
    if (!isDragging) return;
    isDragging = false;
    scheduleResume();
  }

  /* ─── Auto-advance ─── */
  function advance() {
    clearTimeout(autoTimer);
    autoTimer = null;
    goTo((currentPair + 1) % PAIRS.length);
    scheduleNext();
  }

  // Image slides stay up INTERVAL ms. Video slides stay up until the video ends
  // (the 'ended' handler advances); a safety timer covers a video that never loads.
  function scheduleNext() {
    clearTimeout(autoTimer);
    autoTimer = null;
    if (!autoOn) return;
    const v = activeVideo;
    if (v) {
      const left = (v.duration && isFinite(v.duration)) ? (v.duration - (v.currentTime || 0)) : 30;
      autoTimer = setTimeout(advance, Math.max(left, 1) * 1000 + 3000);
    } else {
      autoTimer = setTimeout(advance, INTERVAL);
    }
  }

  function startAuto() {
    autoOn = true;
    scheduleNext();
  }

  function pauseAuto() {
    autoOn = false;
    clearTimeout(autoTimer);
    autoTimer = null;
    clearTimeout(resumeTimer);
    resumeTimer = null;
  }

  function scheduleResume() {
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => {
      if (!autoOn) startAuto();
    }, RESUME_MS);
  }

  function goTo(idx) {
    if (idx === currentPair) return;
    loadPair(idx, true);
  }

  /* ─── Init (SPA: mount under the home-page hero, remove on other pages) ─── */
  function teardown() {
    pauseAuto();
    if (activeVideo) { activeVideo.pause(); activeVideo = null; }
    const sec = document.getElementById('cc-section');
    if (sec) sec.remove();
  }
  function mount() {
    const isHome = location.pathname === '/' || location.pathname === '/index.html';
    const sec = document.getElementById('cc-section');
    if (!isHome) { if (sec) teardown(); return; }
    const hero = document.querySelector('main > section');
    if (!hero) return;
    if (sec && sec.previousElementSibling === hero) return;
    if (sec) teardown();
    const s = document.createElement('section');
    s.id = 'cc-section';
    s.className = 'compare-carousel-section';
    s.setAttribute('aria-label', 'Before and after comparison');
    s.innerHTML = '<div class="cc-head"><p class="cc-kicker">THE DIFFERENCE</p>' +
      '<h2 class="cc-title">The Old Way vs. <span style="white-space:nowrap">Stub-EASE II™</span></h2>' +
      '<p class="cc-sub">Drag the handle to compare.</p></div><div id="compare-carousel"></div>' +
      '<div class="cc-motto-wrap"><p class="cc-motto">Spend your labor hours installing your work; <span class="cc-motto-accent">not fixing it!</span></p>' +
      '<p class="cc-motto-2">Times are changing, and your installation techniques should too&hellip; <span class="cc-motto-accent" style="white-space:nowrap">Stub-EASE II&trade;</span></p></div>';
    hero.insertAdjacentElement('afterend', s);
    buildSlider();
  }
  let pending = false;
  new MutationObserver(() => {
    if (pending) return; pending = true;
    requestAnimationFrame(() => { pending = false; mount(); });
  }).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('popstate', mount);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();

})();
