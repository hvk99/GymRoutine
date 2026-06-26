/**
 * app.js
 * Renders the gym routine site dynamically from window.ROUTINES (data.js).
 * Features: completion checkboxes (localStorage), exercise descriptions,
 * target muscle tags, browser back-button support, URL hash deep-linking.
 */

(function () {
  'use strict';

  const app = document.getElementById('app');

  // ─── localStorage Helpers ──────────────────────────────────────

  const STORAGE_KEY = 'gymroutine_completed';

  function loadCompletions() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch { return {}; }
  }

  function saveCompletion(routineId, dayIndex, done) {
    const data = loadCompletions();
    const key  = `${routineId}__${dayIndex}`;
    if (done) data[key] = true;
    else       delete data[key];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function isDayDone(routineId, dayIndex) {
    return !!loadCompletions()[`${routineId}__${dayIndex}`];
  }

  // ─── DOM Helper ────────────────────────────────────────────────

  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, val] of Object.entries(attrs)) {
      if      (key === 'class')           node.className = val;
      else if (key === 'html')            node.innerHTML = val;
      else if (key.startsWith('on'))      node.addEventListener(key.slice(2), val);
      else                                node.setAttribute(key, val);
    }
    for (const child of children.flat()) {
      if (child == null) continue;
      node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
    }
    return node;
  }

  // ─── Build Home View ──────────────────────────────────────────

  function buildHomeView() {
    const totalDays      = window.ROUTINES.reduce((s, r) => s + r.days.length, 0);
    const totalExercises = window.ROUTINES.reduce(
      (s, r) => s + r.days.reduce((t, d) => t + d.exercises.length, 0), 0
    );

    const hero = el('header', { class: 'hero', id: 'home' },
      el('div', { class: 'hero-badge' }, '🏋️ Training Programs'),
      el('h1',  { class: 'hero-title' }, 'My Gym Routines'),
      el('p',   { class: 'hero-sub' },
        'Science-backed training splits to build strength, muscle, and endurance — pick the program that fits your schedule.'
      ),
      el('div', { class: 'hero-stats' },
        buildStat(window.ROUTINES.length.toString(), 'Programs'),
        buildStat(totalDays.toString(),              'Training Days'),
        buildStat(totalExercises + '+',              'Exercises'),
      )
    );

    const grid = el('div', { class: 'routines-grid' },
      ...window.ROUTINES.map(buildRoutineCard)
    );

    return el('main', { id: 'home-view' },
      hero,
      el('div', { class: 'section-label' }, 'Choose a Program'),
      grid,
      buildFooter()
    );
  }

  function buildStat(num, label) {
    return el('div', { class: 'stat' },
      el('span', { class: 'stat-num' }, num),
      el('span', { class: 'stat-label' }, label)
    );
  }

  function buildRoutineCard(routine) {
    const completedCount = routine.days.filter((_, i) => isDayDone(routine.id, i)).length;
    const total          = routine.days.length;
    const allDone        = completedCount === total;

    const progressBar = el('div', { class: 'card-progress' },
      el('div', { class: 'card-progress-fill', style: `width:${(completedCount/total)*100}%` })
    );
    const progressLabel = el('div', { class: 'card-progress-label' },
      allDone ? '✓ All days complete!' : `${completedCount} / ${total} days done`
    );

    // Per-card reset button — only shown when at least one day is done
    const cardReset = buildCardResetBtn(routine.id, routine.days.length);

    const cardFooter = el('div', { class: 'card-footer' },
      el('button', { class: 'btn-expand', tabindex: '-1' },
        'View Program ',
        el('span', { html: arrowRight() })
      ),
      cardReset
    );

    const card = el('article', {
        class:         'routine-card' + (allDone ? ' all-done' : ''),
        'data-accent':  routine.accent,
        role:          'button',
        tabindex:      '0',
        'aria-label':  `View ${routine.title}`,
      },
      el('div', { class: 'card-icon' }, routine.icon),
      el('h2',  {}, routine.title),
      el('div', { class: 'routine-meta' },
        el('span', {}, `📅 ${routine.daysPerWeek} days/week`),
        el('span', {}, `⚡ ${routine.level}`)
      ),
      el('div', { class: 'day-pills' },
        ...routine.dayPills.map(p => el('span', { class: 'pill' }, p))
      ),
      progressBar,
      progressLabel,
      cardFooter
    );

    card.addEventListener('click',   () => openRoutine(routine.id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openRoutine(routine.id); }
    });

    return card;
  }

  function buildCardResetBtn(routineId, totalDays) {
    const anyDone = Array.from({ length: totalDays }, (_, i) => isDayDone(routineId, i)).some(Boolean);
    if (!anyDone) return null;

    const btn = el('button', { class: 'btn-reset-card', tabindex: '-1', 'aria-label': 'Reset this program' },
      el('span', { html: trashSVG() }),
      'Reset'
    );

    btn.addEventListener('click', (e) => {
      e.stopPropagation(); // Don't open the routine
      resetRoutine(routineId, totalDays);
    });

    return btn;
  }

  // ─── Build Detail View ────────────────────────────────────────

  function buildDetailView(routine) {
    const anyDone = routine.days.some((_, i) => isDayDone(routine.id, i));

    const detailReset = anyDone
      ? el('button', { class: 'btn-reset-detail', id: `reset-detail-${routine.id}` },
          el('span', { html: trashSVG() }),
          'Reset'
        )
      : null;

    const header = el('div', { class: 'detail-header' },
      el('button', { class: 'btn-back', onclick: closeRoutine },
        el('span', { html: arrowLeft() }),
        'All Programs'
      ),
      el('h2', { class: 'detail-title' }, `${routine.icon} ${routine.title}`),
      detailReset
    );

    if (detailReset) {
      detailReset.addEventListener('click', () => {
        resetRoutine(routine.id, routine.days.length, /* inDetail */ true);
      });
    }

    const grid = el('div', { class: 'days-grid' },
      ...routine.days.map((day, i) => buildDayCard(day, routine.id, i))
    );

    return el('section', { id: 'detail-view', 'aria-label': `${routine.title} Detail` },
      header,
      grid,
      buildFooter()
    );
  }

  function buildDayCard(day, routineId, dayIndex) {
    const done        = isDayDone(routineId, dayIndex);
    const checkboxId  = `chk-${routineId}-${dayIndex}`;

    // Custom checkbox
    const checkbox = document.createElement('input');
    checkbox.type      = 'checkbox';
    checkbox.className = 'day-checkbox';
    checkbox.id        = checkboxId;
    checkbox.checked   = done;

    const checkMark  = el('span', { class: 'day-check-mark',  html: checkSVG() });
    const checkLabel = el('label', { class: 'day-check-label', for: checkboxId },
      checkbox,
      checkMark,
      el('span', { class: 'day-check-text' }, done ? 'Done!' : 'Done?')
    );

    const muscleTags = el('div', { class: 'muscle-tags' },
      ...day.muscles.map(m => el('span', { class: `muscle-tag ${m.type}` }, m.name))
    );

    const exerciseItems = day.exercises.map(ex => buildExerciseItem(ex));

    let warmupsDiv = null;
    if (day.warmups && day.warmups.length > 0) {
      warmupsDiv = el('div', { class: 'activity-section warmups-section' },
        el('h4', { class: 'activity-title' }, 'Warm-up'),
        el('ul', { class: 'exercises-list' }, ...day.warmups.map(w => buildExerciseItem(w, '#f59e0b'))) // default warm-up color orange
      );
    }

    let cooldownsDiv = null;
    if (day.cooldowns && day.cooldowns.length > 0) {
      cooldownsDiv = el('div', { class: 'activity-section cooldowns-section' },
        el('h4', { class: 'activity-title' }, 'Post-Workout Stretches'),
        el('ul', { class: 'exercises-list' }, ...day.cooldowns.map(c => buildExerciseItem(c, '#3b82f6'))) // default stretch color blue
      );
    }

    const card = el('div', { class: 'day-card' + (done ? ' completed' : '') },
      el('div', { class: 'day-header' },
        el('div', { class: 'day-header-main' },
          el('div', { class: 'day-num' },  day.dayNum),
          el('div', { class: 'day-name' }, day.name),
          muscleTags
        ),
        checkLabel
      ),
      warmupsDiv,
      el('div', { class: 'activity-section workout-section' },
        (warmupsDiv || cooldownsDiv) ? el('h4', { class: 'activity-title' }, 'Workout') : null,
        el('ul', { class: 'exercises-list' }, ...exerciseItems)
      ),
      cooldownsDiv
    );

    // Checkbox change handler
    checkbox.addEventListener('change', () => {
      const isNowDone = checkbox.checked;
      saveCompletion(routineId, dayIndex, isNowDone);
      card.classList.toggle('completed', isNowDone);
      checkLabel.querySelector('.day-check-text').textContent = isNowDone ? 'Done!' : 'Done?';
      // Refresh the home card progress bar when navigating back
    });

    // Prevent label click from bubbling to card (would trigger navigation)
    checkLabel.addEventListener('click', e => e.stopPropagation());

    return card;
  }

  function buildExerciseItem(ex, defaultColor = null) {
    const nameRow = el('span', { class: 'ex-name-row' },
      el('span', { class: 'ex-name' }, ex.name),
      ex.target ? el('span', { class: 'ex-target' }, ex.target) : null
    );

    return el('li', { class: 'exercise-item' },
      el('div', { class: 'ex-dot', style: `--dot-color: ${ex.color || defaultColor || '#94a3b8'}` }),
      el('div', { class: 'ex-info' },
        nameRow,
        el('span', { class: 'ex-sets' }, ex.sets || ex.duration),
        ex.desc ? el('span', { class: 'ex-desc' }, ex.desc) : null
      )
    );
  }

  // ─── Reset Helper ─────────────────────────────────────────────

  function resetRoutine(routineId, totalDays, inDetail = false) {
    if (!confirm(`Reset all checked days for this program?`)) return;

    const data = loadCompletions();
    for (let i = 0; i < totalDays; i++) delete data[`${routineId}__${i}`];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

    if (inDetail) {
      // Rebuild the detail view so checkboxes uncheck
      const routine = window.ROUTINES.find(r => r.id === routineId);
      if (detailView) app.removeChild(detailView);
      detailView = buildDetailView(routine);
      detailView.classList.add('active');
      app.appendChild(detailView);
    } else {
      // Rebuild home so card progress bars refresh
      if (homeView) app.removeChild(homeView);
      homeView = buildHomeView();
      app.appendChild(homeView);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function buildFooter() {
    return el('footer', {},
      el('p', {
        html: 'Built with ❤️ for the gym. Stay consistent, stay strong. &nbsp;·&nbsp; Hosted on <a href="https://pages.github.com/" target="_blank" rel="noopener">GitHub Pages</a>'
      })
    );
  }

  // ─── Navigation ───────────────────────────────────────────────

  let homeView   = null;
  let detailView = null;

  function openRoutine(id) {
    const routine = window.ROUTINES.find(r => r.id === id);
    if (!routine) return;

    if (detailView) app.removeChild(detailView);
    if (homeView)   homeView.style.display = 'none';

    detailView = buildDetailView(routine);
    detailView.classList.add('active');
    app.appendChild(detailView);

    window.scrollTo({ top: 0, behavior: 'smooth' });
    history.pushState({ routineId: id }, '', `#${id}`);
  }

  function closeRoutine() {
    if (detailView) { app.removeChild(detailView); detailView = null; }

    // Rebuild home to reflect any completion changes
    if (homeView) app.removeChild(homeView);
    homeView = buildHomeView();
    app.appendChild(homeView);

    window.scrollTo({ top: 0, behavior: 'smooth' });
    history.pushState({}, '', window.location.pathname);
  }

  window.addEventListener('popstate', (e) => {
    if (e.state && e.state.routineId) {
      openRoutine(e.state.routineId);
    } else {
      if (detailView) { app.removeChild(detailView); detailView = null; }
      if (homeView)   app.removeChild(homeView);
      homeView = buildHomeView();
      app.appendChild(homeView);
    }
  });

  // ─── SVG Icons ────────────────────────────────────────────────

  function arrowRight() {
    return `<svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>`;
  }

  function arrowLeft() {
    return `<svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>`;
  }

  function checkSVG() {
    return `<svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>`;
  }

  function trashSVG() {
    return `<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>`;
  }


  // ─── Init ─────────────────────────────────────────────────────

  function init() {
    homeView = buildHomeView();
    app.appendChild(homeView);

    const hash = window.location.hash.slice(1);
    if (hash && window.ROUTINES.find(r => r.id === hash)) {
      openRoutine(hash);
    }
  }

  init();

})();
