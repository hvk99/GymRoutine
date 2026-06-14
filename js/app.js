/**
 * app.js
 * Renders the gym routine site dynamically from window.ROUTINES (data.js).
 * Handles home view, detail view navigation, and keyboard accessibility.
 */

(function () {
  'use strict';

  const app = document.getElementById('app');

  // ─── Helpers ──────────────────────────────────────────────────

  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, val] of Object.entries(attrs)) {
      if (key === 'class')         node.className = val;
      else if (key === 'html')     node.innerHTML = val;
      else if (key.startsWith('on')) node.addEventListener(key.slice(2), val);
      else                         node.setAttribute(key, val);
    }
    for (const child of children.flat()) {
      if (child == null) continue;
      node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
    }
    return node;
  }

  // ─── Build Home View ──────────────────────────────────────────

  function buildHomeView() {
    const totalDays      = window.ROUTINES.reduce((sum, r) => sum + r.days.length, 0);
    const totalExercises = window.ROUTINES.reduce(
      (sum, r) => sum + r.days.reduce((s, d) => s + d.exercises.length, 0), 0
    );

    // Hero
    const hero = el('header', { class: 'hero', id: 'home' },
      el('div', { class: 'hero-badge' }, '🏋️ Training Programs'),
      el('h1', { class: 'hero-title' }, 'My Gym Routines'),
      el('p',  { class: 'hero-sub' },
        'Science-backed training splits to build strength, muscle, and endurance — pick the program that fits your schedule.'
      ),
      el('div', { class: 'hero-stats' },
        buildStat(window.ROUTINES.length.toString(), 'Programs'),
        buildStat(totalDays.toString(),              'Training Days'),
        buildStat(totalExercises + '+',              'Exercises'),
      )
    );

    // Cards grid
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
    const card = el('article', {
        class:     'routine-card',
        'data-accent': routine.accent,
        role:      'button',
        tabindex:  '0',
        'aria-label': `View ${routine.title}`,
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
      el('button', { class: 'btn-expand', tabindex: '-1' },
        'View Program ',
        el('span', { html: arrowRight() })
      )
    );

    card.addEventListener('click',   () => openRoutine(routine.id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openRoutine(routine.id); }
    });

    return card;
  }

  // ─── Build Detail View ────────────────────────────────────────

  function buildDetailView(routine) {
    const header = el('div', { class: 'detail-header' },
      el('button', { class: 'btn-back', onclick: closeRoutine },
        el('span', { html: arrowLeft() }),
        'All Programs'
      ),
      el('h2', { class: 'detail-title' }, `${routine.icon} ${routine.title}`)
    );

    const grid = el('div', { class: 'days-grid' },
      ...routine.days.map(buildDayCard)
    );

    return el('section', { id: 'detail-view', 'aria-label': `${routine.title} Detail` },
      header,
      grid,
      buildFooter()
    );
  }

  function buildDayCard(day) {
    const muscleTags = el('div', { class: 'muscle-tags' },
      ...day.muscles.map(m => el('span', { class: `muscle-tag ${m.type}` }, m.name))
    );

    const exerciseItems = day.exercises.map(ex =>
      el('li', { class: 'exercise-item' },
        el('div', { class: 'ex-dot', style: `--dot-color: ${ex.color}` }),
        el('div', { class: 'ex-info' },
          el('span', { class: 'ex-name' }, ex.name),
          el('span', { class: 'ex-sets' }, ex.sets)
        )
      )
    );

    return el('div', { class: 'day-card' },
      el('div', { class: 'day-header' },
        el('div', { class: 'day-num' },  day.dayNum),
        el('div', { class: 'day-name' }, day.name),
        muscleTags
      ),
      el('ul', { class: 'exercises-list' }, ...exerciseItems)
    );
  }

  // ─── Footer ───────────────────────────────────────────────────

  function buildFooter() {
    const footer = el('footer', {},
      el('p', {
        html: 'Built with ❤️ for the gym. Stay consistent, stay strong. &nbsp;·&nbsp; Hosted on <a href="https://pages.github.com/" target="_blank" rel="noopener">GitHub Pages</a>'
      })
    );
    return footer;
  }

  // ─── Navigation ───────────────────────────────────────────────

  let homeView   = null;
  let detailView = null;

  function openRoutine(id) {
    const routine = window.ROUTINES.find(r => r.id === id);
    if (!routine) return;

    // Remove previous detail view if any
    if (detailView) { app.removeChild(detailView); }

    // Hide home
    if (homeView) homeView.style.display = 'none';

    // Build & inject detail
    detailView = buildDetailView(routine);
    detailView.classList.add('active');
    app.appendChild(detailView);

    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Update browser history for back-button support
    history.pushState({ routineId: id }, '', `#${id}`);
  }

  function closeRoutine() {
    if (detailView) {
      app.removeChild(detailView);
      detailView = null;
    }
    if (homeView) homeView.style.display = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    history.pushState({}, '', window.location.pathname);
  }

  // Handle browser back button
  window.addEventListener('popstate', (e) => {
    if (e.state && e.state.routineId) {
      openRoutine(e.state.routineId);
    } else {
      // Rebuild home if navigating back to root
      if (detailView) { app.removeChild(detailView); detailView = null; }
      if (homeView)   homeView.style.display = '';
    }
  });

  // ─── SVG Icons ────────────────────────────────────────────────

  function arrowRight() {
    return `<svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>`;
  }

  function arrowLeft() {
    return `<svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>`;
  }

  // ─── Init ─────────────────────────────────────────────────────

  function init() {
    homeView = buildHomeView();
    app.appendChild(homeView);

    // Support direct deep-link via URL hash (e.g. index.html#ppl)
    const hash = window.location.hash.slice(1);
    if (hash && window.ROUTINES.find(r => r.id === hash)) {
      openRoutine(hash);
    }
  }

  init();

})();
