// Meridia National Statistics Office — hash router and boot logic.
// The site is a single page: each view lives at a hash route (#/, #/population, …) so it works
// from a plain static server with no build step and no network request.

import { VIEWS, bindExplore } from './views.js';
import { META } from './data.js';

const app = document.getElementById('app');
const nav = document.getElementById('siteNav');
const toggle = document.getElementById('navToggle');
const state = { route: '/', view: null };

function normalize(hash) {
  const raw = (hash || '').replace(/^#/, '');
  const path = raw.startsWith('/') ? raw : '/' + raw;
  return path.replace(/\/+$/, '') || '/';
}

function currentRoute() {
  return normalize(location.hash);
}

function setActiveNav(route) {
  nav.querySelectorAll('a[data-route]').forEach((a) => {
    const target = a.getAttribute('data-route');
    const active = target === route || (route !== '/' && target !== '/' && route.startsWith(target));
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

function render() {
  const route = currentRoute();
  const view = VIEWS[route] || VIEWS['/'];
  state.route = route;
  state.view = route in VIEWS ? route : '/';

  app.innerHTML = view.render();
  if (typeof view.bind === 'function') view.bind();

  setActiveNav(route);
  document.title = (route === '/' ? 'Overview' : view.title) + ' · Meridia National Statistics Office';

  // close the mobile menu after navigating
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  window.scrollTo(0, 0);
}

function bindChrome() {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  document.getElementById('footYear').textContent = String(META.referenceYear);
  // Escape closes the mobile menu (keyboard accessibility).
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
}

function boot() {
  bindChrome();
  if (!location.hash) location.replace('#/');
  render();
  window.addEventListener('hashchange', render);
}

boot();

// Introspection surface for testing / debugging.
window.__STATS__ = { state, navigate: (route) => { location.hash = '#' + normalize(route); } };
