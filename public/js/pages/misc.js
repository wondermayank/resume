import { icon, esc, $, $$, toast, confirmDialog } from '../ui.js';
import { listResumes, createResume, saveResume, clearAll, exportAll, importResumes } from '../store.js';
import { TEMPLATES, CATEGORIES } from '../templates.js';
import { renderResume } from '../render.js';
import { SAMPLE } from '../data.js';
import { resumeRow, bindResumeRows } from './dashboard.js';

export function renderResumes(view) {
  const draw = () => {
    const resumes = listResumes();
    const byParent = new Map();
    view.innerHTML = `<div class="page-head"><div><h1>My Resumes</h1><p>Make a new version for each job. Your first resume is never changed.</p></div>
      <div class="add-row"><label class="btn">${icon('upload', 18)}Add backup<input type="file" id="imp" accept=".json" hidden></label><a class="btn btn-primary" href="#/new">${icon('plus', 18)}New resume</a></div></div>
      <div class="card rlist" id="rlist">${resumes.length ? resumes.map(resumeRow).join('') : `<div class="empty mascot-empty"><img src="img/tiny-sad.webp" alt="" width="120" height="auto"><p>You have no resumes yet.</p><a class="btn btn-primary" href="#/new">Create Resume</a></div>`}</div>`;
    void byParent;
    bindResumeRows($('#rlist', view), draw);
    $('#imp', view).addEventListener('change', async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try { const n = importResumes(await f.text()); toast(`${n} resume${n === 1 ? '' : 's'} imported`); draw(); } catch { toast('That is not a Wonder Resume backup file', 'error'); }
    });
  };
  draw();
}

export function renderTemplates(view, query) {
  let cat = query.get('cat') || 'all';
  const draw = () => {
    const shown = TEMPLATES.filter((t) => cat === 'all' || (cat === 'ats' ? t.ats : t.category === cat));
    view.innerHTML = `<div class="page-head"><div><h1>Templates</h1><p>${TEMPLATES.length} clean designs. ATS-safe ones have one column and normal headings. Creative ones are good for portfolios and emails.</p></div></div>
      <div class="filters">${CATEGORIES.map((c) => `<button class="chip ${c.id === cat ? 'on' : ''}" data-cat="${c.id}">${c.label}</button>`).join('')}</div>
      <div class="tpl-grid">${shown.map((t) => `<button class="tpl-card" data-tpl="${t.id}"><div class="tpl-thumb"><div class="tpl-scale">${renderResume({ ...SAMPLE, style: { ...SAMPLE.style, template: t.id } })}</div></div>
        <div class="tpl-info"><b>${t.name}</b><small>${t.desc}</small><br>${t.ats ? '<span class="badge">ATS-friendly</span>' : '<span class="badge warn">Check ATS first</span>'}</div></button>`).join('')}</div>`;
    $$('[data-cat]', view).forEach((b) => b.addEventListener('click', () => { cat = b.dataset.cat; draw(); }));
    $$('[data-tpl]', view).forEach((b) => b.addEventListener('click', () => {
      const r = createResume({ title: 'My Resume' });
      r.style.template = b.dataset.tpl;
      saveResume(r);
      location.hash = `#/editor/${r.id}`;
    }));
  };
  draw();
}

export function renderSettings(view) {
  view.innerHTML = `<div class="page-head"><div><h1>Settings &amp; Privacy</h1><p>Your data stays with you.</p></div></div>
    <div class="two-col">
      <div class="card card-pad"><h3>${icon('lock', 24)}Where your data is kept</h3>
        <ul class="small" style="line-height:1.8;color:var(--ink-2)">
          <li>Your resumes are saved <b>only on this device</b>. They do not have a public link.</li>
          <li>When you use AI, your resume text (never your photo) is sent safely to Google Gemini to get the answer. We do not keep it.</li>
          <li>A file you upload is read for its text and then thrown away right away.</li>
          <li>We never sell your data. If you clear your browser data, your resumes are gone too. Download a backup first.</li>
        </ul></div>
      <div class="card card-pad"><h3>${icon('settings', 24)}Your data</h3>
        <div class="add-row" style="margin-top:16px"><button class="btn" id="backup">${icon('download', 18)}Download a backup of all resumes</button></div>
        <div class="add-row" style="margin-top:12px"><button class="btn btn-danger" id="wipe">${icon('trash', 18)}Delete everything</button></div>
        <p class="small muted">${listResumes().length} resume(s) saved on this device.</p></div>
    </div>`;
  $('#backup', view).addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([exportAll()], { type: 'application/json' }));
    a.download = 'wonder-resume-backup.json'; a.click();
  });
  $('#wipe', view).addEventListener('click', async () => {
    if (await confirmDialog('Delete everything?', 'All your resumes, cover letters and settings on this device will be removed for good. You cannot undo this.', 'Delete everything', true)) {
      clearAll(); toast('Everything was deleted'); location.hash = '#/';
    }
  });
}

const FAQ = [
  ['What is an ATS?', 'ATS means Applicant Tracking System. Many companies use it to store and search resumes. It reads the text in your file, so a simple layout, normal headings and the right keywords help.'],
  ['Does a high ATS score mean I will get the job?', 'No. Every company uses its own tool and settings. Our score checks for common problems, but no tool can promise a job call.'],
  ['Will the AI make things up?', 'No. The AI only rewrites what you tell it. If a number would help, it adds a blank like [X%] for you to fill in with a real number, or delete.'],
  ['PDF or DOCX?', 'Do what the company asks. PDF keeps your design the same everywhere. DOCX (Word) is easy to edit. Both are free, with no watermark.'],
  ['Should I add a photo?', 'For most jobs, no. A photo is not needed and some ATS tools get confused by it. Creative templates let you add one for a portfolio.'],
  ['How do I fit my resume to a job?', 'Open your resume, tap "Match a Job", paste the job post, tap the one-click button, then save it as a new version. Make one version for each job.'],
  ['I am a fresher. What do I add?', 'Add your education, college projects, internships, courses, awards and activities. Pick "Fresher" when you start and we put these first.'],
  ['I have a gap in my work years.', 'Be honest and keep it short. You can add courses, freelance work or volunteering from that time. You can also say it in your cover letter.'],
];

export function renderHelp(view) {
  view.innerHTML = `<div class="page-head"><div><h1>Help</h1><p>Simple answers and tips for a better resume.</p></div></div>
    <div class="two-col"><div class="card card-pad">${FAQ.map(([q, a]) => `<details class="check-row" style="display:block"><summary style="cursor:pointer;font-weight:600">${esc(q)}</summary><p class="muted" style="margin:8px 0 0">${esc(a)}</p></details>`).join('')}</div>
    <div class="card card-pad"><h3>${icon('bulb', 24)}Easy resume tips</h3><ul class="small" style="line-height:1.9;color:var(--ink-2)">
      <li>Start each line with a strong verb, like Led, Built, Grew or Managed.</li><li>Use real numbers to show results.</li><li>Freshers: 1 page. Others: 2 pages at most.</li><li>Use normal headings: Work Experience, Education, Skills.</li><li>Use a simple, professional email address.</li><li>Change your resume for every job you apply to.</li><li>Do not put important text in tables, boxes or pictures.</li></ul>
      <a class="btn btn-primary" href="#/new">Start now ${icon('arrowRight', 18)}</a></div></div>`;
}
