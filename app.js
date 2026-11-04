(() => {
  'use strict';
  const dataset = window.PORTFOLIO_DATA || {projects: [], documents: []};
  const dictionaries = window.PORTFOLIO_I18N || {es: {}, en: {}};
  const $ = selector => document.querySelector(selector);
  const projectsEl = $('#project-grid');
  const docsEl = $('#docs-grid');
  const searchEl = $('#project-search');
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const languageButtons = [...document.querySelectorAll('[data-lang]')];
  const menu = $('#menu-toggle');
  const mobileNav = $('#mobile-nav');
  const themeToggle = $('#theme-toggle');
  let currentFilter = 'todos';
  let currentLanguage = 'es';

  function storageGet(key) { try { return localStorage.getItem(key); } catch (_) { return null; } }
  function storageSet(key, value) { try { localStorage.setItem(key, value); } catch (_) { /* optional */ } }
  function translation(key) { return dictionaries[currentLanguage]?.[key] || dictionaries.es?.[key] || key; }
  function localized(value) { return typeof value === 'string' ? value : (value?.[currentLanguage] || value?.es || ''); }
  function create(tag, className, content) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (content !== undefined) el.textContent = content;
    return el;
  }
  function linkTo(url, className, ariaLabel) {
    const link = create('a', className);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    if (ariaLabel) link.setAttribute('aria-label', ariaLabel);
    return link;
  }
  function projectCard(project) {
    const article = create('article', `project-card${project.featured ? ' project-featured' : ''}`);
    const top = create('div', 'project-card-top');
    top.append(create('span', 'project-number', project.number), create('span', 'project-category', localized(project.eyebrow)));
    const name = localized(project.title);
    const title = create('h3', '', name);
    const description = create('p', '', localized(project.description));
    const bottom = create('div', 'project-card-bottom');
    const tags = create('div', 'project-tags');
    (project.tags || []).forEach(tag => tags.append(create('span', 'project-tag', tag)));
    const link = linkTo(project.url, 'project-link', `${translation('viewProject')} ${name}`);
    link.textContent = '↗';
    bottom.append(tags, link);
    article.append(top, title, description, bottom);
    return article;
  }
  function renderProjects() {
    const query = searchEl.value.trim().toLocaleLowerCase();
    const matching = dataset.projects.filter(project => {
      if (currentFilter !== 'todos' && currentFilter !== project.category) return false;
      const searchable = [
        project.title?.es, project.title?.en,
        project.description?.es, project.description?.en,
        project.eyebrow?.es, project.eyebrow?.en,
        ...(project.tags || [])
      ].join(' ').toLocaleLowerCase();
      return !query || searchable.includes(query);
    });
    projectsEl.replaceChildren(...matching.map(projectCard));
    $('#projects-empty').hidden = matching.length > 0;
    $('#total-projects').textContent = String(dataset.projects.length).padStart(2, '0');
  }
  function renderDocuments() {
    const cards = dataset.documents.map(doc => {
      const article = create('article', 'doc-card');
      const top = create('div', 'doc-top');
      top.append(create('span', 'doc-type', localized(doc.type)), create('span', 'doc-icon', 'DOC /'));
      const title = create('h3', '', localized(doc.title));
      const description = create('p', '', localized(doc.description));
      const bottom = create('div', 'doc-bottom');
      bottom.append(create('span', '', localized(doc.format)));
      const anchor = linkTo(doc.url, '', `${translation('openMaterial')}: ${localized(doc.title)}`);
      anchor.append(document.createTextNode(`${translation('openMaterial')} `), create('span', '', '↗'));
      bottom.append(anchor);
      article.append(top, title, description, bottom);
      return article;
    });
    docsEl.replaceChildren(...cards);
  }
  function updateThemeLabel() {
    const isDark = document.body.dataset.theme === 'dark';
    const label = translation(isDark ? 'themeSwitchLight' : 'themeSwitchDark');
    themeToggle.setAttribute('aria-label', label);
    themeToggle.title = label;
    themeToggle.querySelector('.theme-icon').textContent = isDark ? '☼' : '☾';
  }
  function updateMenuLabel() {
    menu.setAttribute('aria-label', translation(menu.getAttribute('aria-expanded') === 'true' ? 'menuClose' : 'menuOpen'));
  }
  function applyLanguage(lang, updateUrl = true) {
    currentLanguage = (lang === 'en' ? 'en' : 'es');
    document.documentElement.lang = currentLanguage;
    document.title = translation('pageTitle');
    $('meta[name="description"]').content = translation('pageDescription');
    $('meta[property="og:title"]').content = translation('pageTitle');
    $('meta[property="og:description"]').content = translation('pageDescription');
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = translation(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = translation(el.dataset.i18nHtml); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = translation(el.dataset.i18nPlaceholder); });
    $('#language-group').setAttribute('aria-label', translation('langGroup'));
    $('#filters-group').setAttribute('aria-label', translation('filtersLabel'));
    languageButtons.forEach(button => {
      const selected = button.dataset.lang === currentLanguage;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    storageSet('yb-language', currentLanguage);
    if (updateUrl) {
      const url = new URL(window.location.href);
      if (currentLanguage === 'en') url.searchParams.set('lang', 'en');
      else url.searchParams.delete('lang');
      try { window.history.replaceState({}, '', url.pathname + url.search + url.hash); }
      catch (_) { /* file:// preview may restrict history changes; language still works */ }
    }
    updateThemeLabel();
    updateMenuLabel();
    renderProjects();
    renderDocuments();
  }

  filterButtons.forEach(button => button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach(other => {
      const selected = other === button;
      other.classList.toggle('active', selected);
      other.setAttribute('aria-pressed', String(selected));
    });
    renderProjects();
  }));
  searchEl.addEventListener('input', renderProjects);
  languageButtons.forEach(button => button.addEventListener('click', () => applyLanguage(button.dataset.lang)));
  const theme = storageGet('yb-theme');
  if (theme === 'light' || theme === 'dark') document.body.dataset.theme = theme;
  themeToggle.addEventListener('click', () => {
    document.body.dataset.theme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
    storageSet('yb-theme', document.body.dataset.theme);
    updateThemeLabel();
  });
  menu.addEventListener('click', () => {
    const isOpen = menu.getAttribute('aria-expanded') === 'true';
    menu.setAttribute('aria-expanded', String(!isOpen));
    mobileNav.hidden = isOpen;
    updateMenuLabel();
  });
  function closeMenu() {
    mobileNav.hidden = true;
    menu.setAttribute('aria-expanded', 'false');
    updateMenuLabel();
  }
  mobileNav.querySelectorAll('a').forEach(anchor => anchor.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !mobileNav.hidden) { closeMenu(); menu.focus(); }
  });
  $('#year').textContent = String(new Date().getFullYear());
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  const initial = (urlLang === 'es' || urlLang === 'en') ? urlLang : (storageGet('yb-language') || 'es');
  applyLanguage(initial, false);
})();
