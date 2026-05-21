/* ============================================================
   SUPERLOCAL PITCH DECK — script.js
   Vanilla JS only — no external dependencies.
   ============================================================ */

(function () {
  'use strict';

  // ─── CONFIG ───────────────────────────────────────────────
  const TOTAL_PUBLIC_SLIDES = 12; // slides shown in counter/dots (slide 13 is hidden/internal)
  const TOTAL_SLIDES = 13;

  const SLIDE_TITLES = [
    'Title',
    'The Problem',
    'The Solution',
    'The Product',
    'Market Size',
    'Business Model',
    'Traction',
    'Competition',
    'Go-To-Market',
    'The Team',
    'The Ask',
    'Close',
    'Application Notes',
  ];

  // ─── STATE ────────────────────────────────────────────────
  let currentSlide = 1;
  let isOverviewOpen = false;

  // ─── DOM REFERENCES ──────────────────────────────────────
  const slides = document.querySelectorAll('.slide');
  const navPrev = document.getElementById('nav-prev');
  const navNext = document.getElementById('nav-next');
  const slideCounter = document.getElementById('slide-counter');
  const progressDotsEl = document.getElementById('progress-dots');
  const overviewOverlay = document.getElementById('overview-overlay');
  const overviewGrid = document.getElementById('overview-grid');
  const keyboardHint = document.getElementById('keyboard-hint');

  // ─── INIT ────────────────────────────────────────────────
  function init() {
    buildProgressDots();
    buildOverviewGrid();
    readHashSlide();
    goToSlide(currentSlide, false);
    setupKeyboardHint();
  }

  // ─── SLIDE NAVIGATION ────────────────────────────────────
  function goToSlide(n, animate) {
    if (typeof animate === 'undefined') animate = true;
    n = Math.max(1, Math.min(TOTAL_SLIDES, n));

    const prev = currentSlide;
    currentSlide = n;

    slides.forEach(function (slide, i) {
      const slideNum = i + 1;
      slide.classList.remove('active', 'prev');
      if (!animate) {
        slide.style.transition = 'none';
      } else {
        slide.style.transition = '';
      }
      if (slideNum === currentSlide) {
        slide.classList.add('active');
      } else if (slideNum < currentSlide) {
        slide.classList.add('prev');
      }
      // Force reflow so transition is re-enabled after no-animate
      if (!animate) {
        void slide.offsetHeight;
        slide.style.transition = '';
      }
    });

    updateCounter();
    updateDots();
    updateNavButtons();
    updateHash();
    updateOverviewActiveThumb();
  }

  function nextSlide() {
    if (currentSlide < TOTAL_SLIDES) {
      goToSlide(currentSlide + 1);
    }
  }

  function prevSlide() {
    if (currentSlide > 1) {
      goToSlide(currentSlide - 1);
    }
  }

  // Expose goToSlide globally so inline onclick handlers in HTML can call it
  window.goToSlide = goToSlide;

  // ─── COUNTER ─────────────────────────────────────────────
  function updateCounter() {
    const displayCurrent = Math.min(currentSlide, TOTAL_PUBLIC_SLIDES);
    slideCounter.textContent = displayCurrent + ' / ' + TOTAL_PUBLIC_SLIDES;
    // Hide counter on slide 13
    if (currentSlide === 13) {
      slideCounter.style.display = 'none';
    } else {
      slideCounter.style.display = '';
    }
  }

  // ─── PROGRESS DOTS ───────────────────────────────────────
  function buildProgressDots() {
    progressDotsEl.innerHTML = '';
    for (var i = 1; i <= TOTAL_SLIDES; i++) {
      var dot = document.createElement('button');
      dot.className = 'dot' + (i === 13 ? ' gap-dot' : '');
      dot.setAttribute('aria-label', 'Go to slide ' + i);
      dot.setAttribute('data-slide', i);
      dot.addEventListener('click', function () {
        goToSlide(parseInt(this.getAttribute('data-slide'), 10));
      });
      progressDotsEl.appendChild(dot);
    }
  }

  function updateDots() {
    var dots = progressDotsEl.querySelectorAll('.dot');
    dots.forEach(function (dot, i) {
      dot.classList.toggle('active', i + 1 === currentSlide);
    });
  }

  // ─── NAV BUTTONS ─────────────────────────────────────────
  function updateNavButtons() {
    navPrev.classList.toggle('hidden', currentSlide <= 1);
    navNext.classList.toggle('hidden', currentSlide >= TOTAL_SLIDES);
  }

  // ─── HASH MANAGEMENT ─────────────────────────────────────
  function updateHash() {
    var state = { slide: currentSlide };
    var url = '#slide-' + currentSlide;
    if (history.replaceState) {
      history.replaceState(state, '', url);
    }
  }

  function readHashSlide() {
    var hash = window.location.hash;
    if (hash && hash.startsWith('#slide-')) {
      var n = parseInt(hash.replace('#slide-', ''), 10);
      if (!isNaN(n) && n >= 1 && n <= TOTAL_SLIDES) {
        currentSlide = n;
      }
    }
  }

  // ─── KEYBOARD HINT ───────────────────────────────────────
  function setupKeyboardHint() {
    if (!keyboardHint) return;
    setTimeout(function () {
      keyboardHint.classList.add('hidden');
    }, 4000);
  }

  // ─── OVERVIEW ────────────────────────────────────────────
  function buildOverviewGrid() {
    overviewGrid.innerHTML = '';

    slides.forEach(function (slide, i) {
      var slideNum = i + 1;
      var thumb = document.createElement('div');
      thumb.className = 'overview-thumb' + (slideNum === currentSlide ? ' active-thumb' : '');
      thumb.setAttribute('data-slide', slideNum);
      thumb.setAttribute('title', 'Slide ' + slideNum + ': ' + SLIDE_TITLES[i]);

      // Clone the slide's inner content at a small scale
      var inner = document.createElement('div');
      inner.className = 'overview-thumb-inner';

      var cloned = slide.cloneNode(true);
      // Remove interactive bits from clone
      cloned.querySelectorAll('button, a').forEach(function (el) {
        el.setAttribute('tabindex', '-1');
        el.style.pointerEvents = 'none';
      });
      cloned.style.position = 'static';
      cloned.style.width = '100%';
      cloned.style.height = '100%';
      cloned.style.transform = 'none';
      cloned.style.display = 'flex';
      cloned.style.overflow = 'hidden';
      cloned.classList.remove('active', 'prev');

      // Scale down to thumb size — the thumb is ~180px wide; viewport is ~1200px → scale ~0.15
      var scaleW = 180 / (window.innerWidth || 1200);
      var scaleH = 112 / (window.innerHeight || 700);
      var scale = Math.min(scaleW, scaleH);

      var wrapper = document.createElement('div');
      wrapper.style.width = (window.innerWidth || 1200) + 'px';
      wrapper.style.height = (window.innerHeight || 700) + 'px';
      wrapper.style.transform = 'scale(' + scale + ')';
      wrapper.style.transformOrigin = 'top left';
      wrapper.style.pointerEvents = 'none';
      wrapper.style.overflow = 'hidden';
      wrapper.appendChild(cloned);
      inner.appendChild(wrapper);

      var label = document.createElement('div');
      label.className = 'overview-thumb-label';
      label.textContent = slideNum + '. ' + SLIDE_TITLES[i];

      thumb.appendChild(inner);
      thumb.appendChild(label);

      thumb.addEventListener('click', function () {
        goToSlide(parseInt(this.getAttribute('data-slide'), 10));
        toggleOverview();
      });

      overviewGrid.appendChild(thumb);
    });
  }

  function updateOverviewActiveThumb() {
    var thumbs = overviewGrid.querySelectorAll('.overview-thumb');
    thumbs.forEach(function (thumb, i) {
      thumb.classList.toggle('active-thumb', i + 1 === currentSlide);
    });
  }

  function toggleOverview() {
    isOverviewOpen = !isOverviewOpen;
    if (isOverviewOpen) {
      overviewOverlay.classList.add('visible');
      updateOverviewActiveThumb();
    } else {
      overviewOverlay.classList.remove('visible');
    }
  }

  window.toggleOverview = toggleOverview;

  // ─── KEYBOARD NAVIGATION ─────────────────────────────────
  document.addEventListener('keydown', function (e) {
    if (isOverviewOpen) {
      if (e.key === 'Escape') toggleOverview();
      return;
    }
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        e.preventDefault();
        nextSlide();
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        e.preventDefault();
        prevSlide();
        break;
      case 'Escape':
        toggleOverview();
        break;
    }
  });

  // ─── NAV BUTTON CLICK ────────────────────────────────────
  navPrev.addEventListener('click', prevSlide);
  navNext.addEventListener('click', nextSlide);

  // ─── TOUCH / SWIPE SUPPORT ───────────────────────────────
  var touchStartX = 0;
  var touchStartY = 0;
  var touchStartTime = 0;

  document.addEventListener('touchstart', function (e) {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    touchStartTime = Date.now();
  }, { passive: true });

  document.addEventListener('touchend', function (e) {
    // On mobile, slides are stacked vertically (CSS handles this), so only intercept
    // on larger screens where the deck is in slide-show mode
    if (window.innerWidth <= 768) return;

    var dx = e.changedTouches[0].clientX - touchStartX;
    var dy = e.changedTouches[0].clientY - touchStartY;
    var dt = Date.now() - touchStartTime;

    var isHorizontal = Math.abs(dx) > Math.abs(dy);
    var isFast = dt < 400;
    var isLongEnough = Math.abs(dx) > 50;

    if (isHorizontal && isFast && isLongEnough) {
      if (dx < 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  }, { passive: true });

  // ─── BROWSER BACK/FORWARD ────────────────────────────────
  window.addEventListener('popstate', function (e) {
    if (e.state && e.state.slide) {
      goToSlide(e.state.slide, false);
    }
  });

  // ─── COPY BUTTON ─────────────────────────────────────────
  window.copyText = function (textElId, btn) {
    var el = document.getElementById(textElId);
    if (!el) return;
    var text = el.textContent || el.innerText || '';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        flashCopied(btn);
      }).catch(function () {
        fallbackCopy(text, btn);
      });
    } else {
      fallbackCopy(text, btn);
    }
  };

  function fallbackCopy(text, btn) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand('copy');
      flashCopied(btn);
    } catch (e) {
      btn.textContent = 'Failed';
    }
    document.body.removeChild(ta);
  }

  function flashCopied(btn) {
    var original = btn.textContent;
    btn.textContent = 'Copied!';
    btn.classList.add('copied');
    setTimeout(function () {
      btn.textContent = original;
      btn.classList.remove('copied');
    }, 2000);
  }

  // ─── START ────────────────────────────────────────────────
  init();

})();
