import { icon, esc, $, $$, timeAgo, toast, confirmDialog } from '../ui.js';
import { listResumes, getState, setSetting, duplicateResume, deleteResume } from '../store.js';
import { runAtsChecks } from '../ats.js';
import { userName } from '../app.js';
import { TOOLS } from './tools.js';

export function resumeRow(r) {
  const score = r.match?.score;
  const ats = runAtsChecks(r).score;
  return `<div class="ritem" data-id="${r.id}">
    <div class="ritem-ic">${icon('file', 22)}</div>
    <div><b data-open>${esc(r.title)}</b><small>${r.targetJob ? `${esc(r.targetJob)} · ` : ''}Updated ${timeAgo(r.updatedAt)}</small></div>
    ${score != null ? `<span class="pill">${icon('target', 16)}${score}% Job match</span>` : `<span class="pill grey">${icon('shield', 16)}ATS ${ats}%</span>`}
    <div class="ritem-actions">
      <button class="icon-btn" data-act="edit" aria-label="Edit">${icon('pencil')}</button>
      <button class="icon-btn" data-act="dup" aria-label="Duplicate">${icon('copy')}</button>
      <button class="icon-btn" data-act="more" aria-label="More actions">${icon('dots')}</button>
    </div>
  </div>`;
}

export function bindResumeRows(container, rerender) {
  $$('.ritem', container).forEach((row) => {
    const id = row.dataset.id;
    const open = () => { location.hash = `#/editor/${id}`; };
    $('[data-open]', row).addEventListener('click', open);
    $('[data-act=edit]', row).addEventListener('click', open);
    $('[data-act=dup]', row).addEventListener('click', () => { duplicateResume(id); toast('Copy made'); rerender(); });
    $('[data-act=more]', row).addEventListener('click', (e) => {
      e.stopPropagation();
      $$('.dropdown').forEach((d) => d.remove());
      const dd = document.createElement('div');
      dd.className = 'dropdown';
      dd.innerHTML = `
        <button data-a="optimise">${icon('target', 18)}Match to a job</button>
        <button data-a="ats">${icon('shield', 18)}Check ATS score</button>
        <button data-a="download">${icon('download', 18)}Download</button>
        <button data-a="cover">${icon('mail', 18)}Write a cover letter</button>
        <button data-a="delete" class="danger">${icon('trash', 18)}Delete</button>`;
      row.querySelector('.ritem-actions').appendChild(dd);
      const close = () => { dd.remove(); document.removeEventListener('click', close); };
      setTimeout(() => document.addEventListener('click', close));
      dd.addEventListener('click', async (ev) => {
        const a = ev.target.closest('button')?.dataset.a;
        if (a === 'optimise') location.hash = `#/editor/${id}/optimise`;
        if (a === 'ats') location.hash = `#/ats/${id}`;
        if (a === 'download') location.hash = `#/editor/${id}/download`;
        if (a === 'cover') location.hash = `#/tools/cover-letter?resume=${id}`;
        if (a === 'delete' && await confirmDialog('Delete this resume?', 'It will be removed from this device for good. You cannot undo this.', 'Delete', true)) {
          deleteResume(id); toast('Resume deleted'); rerender();
        }
      });
    });
  });
}

const TIPS = [
  'Paste a job post into "Match a Job". We will change your resume to fit that job.',
  'Freshers: keep your resume to one page. Short and clear is best.',
  'Use numbers. "Grew sales by 20%" is better than "Did sales".',
  'Download a backup now and then. Your resumes are saved only on this device.',
];

function setupTip() {
  const clean = () => document.querySelectorAll('.tip-fab,.tip-pop').forEach((n) => n.remove());
  clean();
  let i = 0;
  const fab = document.createElement('button');
  fab.className = 'tip-fab'; fab.type = 'button'; fab.setAttribute('aria-label', 'Show a quick tip'); fab.innerHTML = icon('bulb', 24);
  const pop = document.createElement('div');
  pop.className = 'tip-pop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Quick tip');
  pop.innerHTML = `<button class="icon-btn tip-x" aria-label="Close tip">${icon('x', 18)}</button><div class="tip-in">${icon('bulb', 26)}<div><b>Quick tip <span id="tip-n"></span></b><p id="tip-t"></p></div></div><div class="tip-foot"><button class="btn btn-sm" id="tip-next">Next tip ${icon('arrowRight', 16)}</button><button class="btn btn-sm btn-primary" id="tip-ok">Got it</button></div>`;
  document.body.append(fab, pop);
  const show = () => { pop.querySelector('#tip-t').textContent = TIPS[i]; pop.querySelector('#tip-n').textContent = `${i + 1}/${TIPS.length}`; pop.classList.add('open'); };
  const hide = () => { pop.classList.remove('open'); setSetting('tipDismissed', true); };
  fab.addEventListener('click', () => (pop.classList.contains('open') ? hide() : show()));
  pop.querySelector('.tip-x').addEventListener('click', hide);
  pop.querySelector('#tip-ok').addEventListener('click', hide);
  pop.querySelector('#tip-next').addEventListener('click', () => { i = (i + 1) % TIPS.length; show(); });
  window.addEventListener('hashchange', clean, { once: true });
  if (!getState().settings.tipDismissed) setTimeout(() => { if (pop.isConnected && !document.querySelector('.introjs-overlay')) show(); }, 6000);
}

export function renderDashboard(view) {
  const draw = () => {
    const resumes = listResumes();
    const name = userName();
    const latest = resumes[0];
    const checks = latest ? runAtsChecks(latest).checks : null;
    const st = (id) => checks?.find((c) => c.id === id)?.status || 'pass';
    const sectionsOk = checks ? (['experience', 'education', 'contact'].every((x) => st(x) === 'pass') ? 'pass' : 'warn') : 'pass';
    const steps = [['Pick a job', 'Choose a job, or paste a job post.'], ['Add your details', 'Fill in your info. AI can help you write.'], ['Choose a design', 'Pick from 20+ clean templates.'], ['Download', 'Get a PDF or Word file. It is free.']];

    view.innerHTML = `<div class="dash">
      <section class="hero-home">
        <div class="hero-txt">
          <span class="hero-pill">${icon('sparkles', 16)} Free. No sign up.</span>
          <h1>Hi ${esc(name || 'there')}, let's make your resume</h1>
          <p>Tell us about yourself in simple words. AI writes a neat resume for you. Download it as PDF or Word in minutes.</p>
          <div class="hero-actions"><a class="btn btn-light btn-lg" href="#/new">${icon('filePlus', 20)} Create my resume</a><a class="btn btn-ghost-light btn-lg" href="#/templates">See templates</a></div>
          <ul class="hero-points"><li>${icon('check', 16)}ATS friendly</li><li>${icon('check', 16)}No watermark</li><li>${icon('check', 16)}Works on your phone</li></ul>
        </div>
        <div class="hero-art" aria-hidden="true">
          <div class="hp hp-back"></div>
          <div class="hp hp-front"><i class="nm"></i><i class="hd"></i><i class="ln" style="width:100%"></i><i class="ln" style="width:86%"></i><i class="ln" style="width:92%"></i><i class="sc"></i><i class="ln" style="width:100%"></i><i class="ln" style="width:70%"></i><i class="sc"></i><i class="ln" style="width:90%"></i><i class="ln" style="width:60%"></i></div>
          <span class="hchip c1">${icon('shieldCheck', 18)} ATS ready</span>
          <span class="hchip c2">${icon('sparkles', 18)} AI written</span>
          <span class="hchip c3">${icon('download', 18)} PDF and Word</span>
        </div>
      </section>

      <section class="dash-sec"><div class="list-head"><h2>My Resumes <span>(${resumes.length})</span></h2>${resumes.length ? '<a href="#/resumes" class="link-btn">See all</a>' : ''}</div>
        <div class="card rlist" id="rlist">${resumes.length ? resumes.slice(0, 5).map(resumeRow).join('') : `<div class="empty mascot-empty"><img src="img/tiny-sad.webp" alt="" width="120" height="auto"><p><b>You have no resumes yet.</b><br>Make your first one. It takes about 10 minutes.</p><a class="btn btn-primary" href="#/new">Create Resume</a></div>`}</div>
      </section>

      <section class="dash-sec"><h2 class="sec-title">How it works</h2>
        <ol class="num-row">${steps.map(([t, d], i) => `<li><span class="n">${i + 1}</span><div><b>${t}</b><small>${d}</small></div></li>`).join('')}</ol>
        <a class="btn btn-primary btn-lg" href="#/new">Create My Resume ${icon('arrowRight', 18)}</a>
      </section>

      <section class="dash-sec"><h2 class="sec-title">More tools</h2><p class="sec-sub">Free helpers for your job search.</p>
        <ol class="num-list">${Object.entries(TOOLS).map(([id, t], i) => `<li><a class="num-item" href="#/tools/${id}"><span class="n">${i + 1}</span>${icon(t.icon, 22)}<span class="num-t"><b>${t.label}</b><small>${t.desc}</small></span>${icon('chevRight', 18)}</a></li>`).join('')}</ol>
      </section>

      <section class="dash-sec health"><h2 class="sec-title">Is your resume easy to read for job sites?</h2>
        <ul class="checklist inline">${[['Layout', st('formatting')], ['Keywords', st('keywords')], ['Sections', sectionsOk], ['Easy to read', st('readability')]]
          .map(([l, s]) => `<li><span class="tick ${checks ? (s === 'pass' ? '' : s) : ''}">${icon(s === 'pass' || !checks ? 'check' : s === 'fail' ? 'x' : 'alert', 15)}</span>${l}</li>`).join('')}</ul>
        <a class="btn btn-outline" href="#/ats${latest ? `/${latest.id}` : ''}">Check my resume ${icon('arrowRight', 18)}</a>
      </section>
      <section class="dash-sec more-ways"><h2 class="sec-title">More ways to start</h2>
        <div class="mw-row">
          <a class="mw" href="#/new?mode=upload">${icon('upload', 26)}<span><b>Upload Old Resume</b><small>Make it better</small></span></a>
          <a class="mw" href="#/optimiser">${icon('target', 26)}<span><b>Match a Job</b><small>Fit your resume to one job</small></span></a>
          <a class="mw" href="#/ats">${icon('shieldCheck', 26)}<span><b>Check ATS Score</b><small>See if job sites can read it</small></span></a>
        </div>
      </section>
    </div>`;

    bindResumeRows($('#rlist', view), draw);
    setupTip();
  };
  draw();
}
