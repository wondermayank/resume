import { icon, esc, $, $$, modal, toast } from './ui.js';
import { getState, setProfile, listResumes } from './store.js';
import { IN_CITIES, JOB_PROFILES } from './data.js';
import { renderDashboard } from './pages/dashboard.js';
import { renderStart } from './pages/start.js';
import { renderEditor } from './pages/editor.js';
import { renderResumes, renderTemplates, renderSettings, renderHelp } from './pages/misc.js';
import { renderAtsPage, renderOptimiserPage } from './pages/analysis.js';
import { renderTool, TOOLS } from './pages/tools.js';
import { API_BASE } from './config.js';
import { hideLoader } from './ui.js';
import { siteHeader, siteFooter, bindTheme, bindTour, bindHeader, bindSafety } from './wonder.js';
export { siteFooter };

// Wake the API server early (Render's free plan sleeps when idle), so AI is
// ready by the time the user needs it.
fetch(`${API_BASE}/api/health`, { method: 'GET', cache: 'no-store' }).catch(() => {});

$('#in-cities').innerHTML = IN_CITIES.map((c) => `<option value="${esc(c)}">`).join('');
$('#job-profiles').innerHTML = JOB_PROFILES.map((c) => `<option value="${esc(c)}">`).join('');

const root = $('#root');
let cleanup = null;

export const navigate = (hash) => { location.hash = hash; };

export function userName() {
  const s = getState();
  if (s.profile.name) return s.profile.name;
  const r = listResumes().find((x) => x.personal.fullName);
  return r ? r.personal.fullName.split(' ')[0] : '';
}

const NAV = [
  { id: 'home', href: '#/', label: 'Home', icon: 'home' },
  { id: 'resumes', href: '#/resumes', label: 'My Resumes', icon: 'file' },
  { id: 'templates', href: '#/templates', label: 'Templates', icon: 'grid' },
  { id: 'optimiser', href: '#/optimiser', label: 'Match a Job', icon: 'target' },
  { id: 'ats', href: '#/ats', label: 'Check ATS Score', icon: 'shield' },
];

function shell(active) {
  const name = userName();
  const toolsOpen = active === 'tools';
  const moreOpen = active === 'help' || active === 'settings';
  let rail = true; // small by default
  try { rail = localStorage.getItem('wr_rail') !== '0'; } catch (e) { /* ignore */ }
  const group = (id, ic, label, open, body) => `<button class="nav-item" id="${id}-toggle" data-group="${id}" aria-expanded="${open}" title="${label}">${icon(ic, 22)}<span class="lbl">${label}</span>${icon('chevDown', 18, `nav-chev ${open ? 'open' : ''}`)}</button>
        <div class="sub ${open ? 'open' : ''}" id="${id}-sub">${body}</div>`;
  return `${siteHeader(name)}<div class="app ${rail ? 'rail' : ''}" id="app-shell">
    <aside class="sidebar" id="sidebar">
      <nav class="nav" aria-label="Main">
        ${NAV.map((n) => `<a href="${n.href}" title="${n.label}" class="${active === n.id ? 'active' : ''}">${icon(n.icon, 22)}<span class="lbl">${n.label}</span></a>`).join('')}
        ${group('tools', 'sparkles', 'More Tools', toolsOpen, Object.entries(TOOLS).map(([id, t], i) => `<a href="#/tools/${id}" class="${location.hash === `#/tools/${id}` ? 'active' : ''}"><span class="n">${i + 1}</span>${t.label}</a>`).join(''))}
        ${group('more', 'help', 'Help & Settings', moreOpen, `<a href="#/help" class="${active === 'help' ? 'active' : ''}"><span class="n">1</span>Help</a><a href="#/settings" class="${active === 'settings' ? 'active' : ''}"><span class="n">2</span>Settings</a>`)}
      </nav>
      <div class="side-spacer"></div>
      <button class="nav-item side-collapse" id="side-collapse" type="button" title="Make the menu small or big" aria-label="Make the menu small or big">${icon('chevRight', 20)}<span class="lbl">Make small</span></button>
    </aside>
    <div class="main"><main class="page" id="view"></main></div>
  </div>${siteFooter()}`;
}

function bindShell() {
  const shellEl = $('#app-shell');
  $$('[data-group]').forEach((btn) => btn.addEventListener('click', () => {
    if (shellEl.classList.contains('rail')) { shellEl.classList.remove('rail'); try { localStorage.setItem('wr_rail', '0'); } catch (e) { /* ignore */ } }
    const sub = $(`#${btn.dataset.group}-sub`);
    const open = !sub.classList.contains('open');
    sub.classList.toggle('open', open);
    $('.nav-chev', btn).classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  }));
  $('#side-collapse').addEventListener('click', () => {
    const on = shellEl.classList.toggle('rail');
    try { localStorage.setItem('wr_rail', on ? '1' : '0'); } catch (e) { /* ignore */ }
  });
  $$('#sidebar a').forEach((a) => a.addEventListener('click', () => $('#sidebar').classList.remove('open')));
  $('#bell').addEventListener('click', () => modal({ title: 'Notifications', body: '<p class="muted">You\'re all caught up. Tips and reminders will appear here.</p>' }));
  $('#user-chip').addEventListener('click', () => {
    const m = modal({
      title: 'Your profile',
      body: `<div class="field"><label for="pn">What should we call you?</label><input class="input" id="pn" value="${esc(getState().profile.name || '')}" placeholder="First name"></div>
        <p class="small muted">${icon('lock', 14)} Your resumes are saved only in this browser. Nothing is stored on our servers.</p>`,
      footer: '<button class="btn" data-close>Cancel</button><button class="btn btn-primary" id="pn-save">Save</button>',
    });
    $('#pn-save', m.el).addEventListener('click', () => { setProfile({ name: $('#pn', m.el).value.trim() }); m.close(); route(); });
  });
}

function parse() {
  const h = location.hash.replace(/^#\/?/, '');
  const [path, query = ''] = h.split('?');
  return { parts: path.split('/').filter(Boolean), query: new URLSearchParams(query) };
}

function route() {
  if (typeof cleanup === 'function') cleanup();
  cleanup = null;
  window.scrollTo(0, 0);
  const { parts, query } = parse();
  const [a, b, c] = parts;

  if (a === 'editor' && b) {
    document.title = 'Resume Editor – Wonder Resume';
    cleanup = renderEditor(root, b, c || 'details', query);
    return;
  }
  const active = !a ? 'home' : a === 'new' ? 'home' : a;
  root.innerHTML = shell(active);
  bindShell();
  bindTheme();
  bindHeader();
  bindSafety(toast);
  bindTour(active);
  const view = $('#view');
  switch (a) {
    case undefined: cleanup = renderDashboard(view); break;
    case 'new': cleanup = renderStart(view, query); break;
    case 'resumes': cleanup = renderResumes(view); break;
    case 'templates': cleanup = renderTemplates(view, query); break;
    case 'ats': cleanup = renderAtsPage(view, b); break;
    case 'optimiser': cleanup = renderOptimiserPage(view, b); break;
    case 'tools': cleanup = renderTool(view, b || 'cover-letter', query); break;
    case 'settings': cleanup = renderSettings(view); break;
    case 'help': cleanup = renderHelp(view); break;
    default: location.replace('/404.html');
  }
  document.title = 'Wonder Resume – Free ATS Resume Builder';
}

window.addEventListener('hashchange', route);
window.addEventListener('hr:save-error', () => import('./ui.js').then(({ toast }) => toast('Could not save — browser storage is full. Try removing a photo or old resumes.', 'error', 6000)));
route();
requestAnimationFrame(() => setTimeout(hideLoader, 450));
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}
