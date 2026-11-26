// Guided onboarding: how to start → experience level → target job → content.
import { icon, esc, $, $$, toast, busy } from '../ui.js';
import { createResume, saveResume, applyStructured, orderFor } from '../store.js';
import { ai, extractFile, fetchJob } from '../api.js';
import { EXPERIENCE_LEVELS, JOB_PROFILES } from '../data.js';

const MODES = [
  { id: 'ai', title: 'Write with AI', badge: 'Best choice', desc: 'Tell us about yourself. AI writes your resume.', icon: 'sparkles' },
  { id: 'upload', title: 'Upload old resume', desc: 'Add your old PDF or Word file. We make it better.', icon: 'upload' },
  { id: 'scratch', title: 'Start from zero', desc: 'Pick a template and type it yourself.', icon: 'filePlus' },
];

const AI_PROMPT = {
  experienced: `My name is …, email …, phone +91 …, I live in …
I work as … at … since … (what I do: …)
Before that I was … at … from … to …
Education: … from … (year)
Skills: …
Achievements / numbers I'm proud of: …`,
  fresher: `My name is …, email …, phone +91 …, I live in …
I completed … (degree) from … in … with … CGPA/%
Projects: … (what it did, tools used)
Internships / training: …
Skills: …
Activities / achievements: …`,
};

export function renderStart(view, query) {
  const st = { mode: query.get('mode') || 'ai', level: 'fresher', job: query.get('job') || '', jd: '', file: null };

  view.innerHTML = `<div class="wiz-card">
    <div class="page-head"><div><h1>Let's make your resume</h1><p>Answer 3 quick steps. You can change anything later.</p></div></div>

    <div class="wiz-step"><h3>1. How much work experience do you have?</h3><p>This tells us what to show first.</p>
      <div class="level-grid" id="levels">${EXPERIENCE_LEVELS.map((l) => `<button class="level ${st.level === l.id ? 'on' : ''}" data-level="${l.id}">${icon(l.icon, 22)}<b>${l.label}</b><small>${l.desc}</small></button>`).join('')}</div>
    </div>

    <div class="wiz-step"><h3>2. Which job do you want?</h3><p>Pick a job or type your own. You can also paste the job post to fit your resume to it.</p>
      <div class="field"><div class="with-ic">${icon('search', 18)}<input class="input" id="job" list="job-profiles" placeholder="Type a job, like Data Analyst" value="${esc(st.job)}"></div></div>
      <div class="chips" id="job-chips" style="margin:-6px 0 16px">${JOB_PROFILES.slice(0, 10).map((j) => `<button class="chip" data-job="${esc(j)}">${esc(j)}</button>`).join('')}</div>
      <details id="jd-wrap"><summary class="link-btn" style="margin-bottom:12px">${icon('plus', 16)} Add a job post (optional)</summary>
        <div class="field"><label for="jd">Job post</label><textarea class="textarea" id="jd" rows="6" placeholder="Paste the full job post here…"></textarea></div>
        <div class="field"><label for="jd-url">…or the link to the job post <span class="opt">(Optional)</span></label>
          <div style="display:flex;gap:8px"><input class="input" id="jd-url" placeholder="https://…"><button class="btn" id="jd-fetch">Fetch</button></div></div>
      </details>
    </div>

    <div class="wiz-step" id="step4"></div>
    <div class="other-ways" id="modes"></div>
    <p class="small muted">By going ahead, you agree to the <a href="https://wondermayank.in/terms" target="_blank" rel="noopener noreferrer">Terms</a> and <a href="https://wondermayank.in/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>. When you use AI, your text (never your photo) goes to Google Gemini.</p>
  </div>`;

  const drawStep4 = () => {
    const el = $('#step4', view);
    if (st.mode === 'ai') {
      const ex = AI_PROMPT[['student', 'fresher'].includes(st.level) ? 'fresher' : 'experienced'];
      el.innerHTML = `<h3>3. Tell us about yourself</h3><p>Write in simple words. Hindi and English mixed is fine. AI turns it into a neat resume. It uses <b>only</b> what you write and never makes things up.</p>
        <div class="hint">${icon('info', 18)}<div>Write your contact details, education, jobs or projects with dates, skills, and real numbers (like marks or sales).</div></div>
        <div class="field"><textarea class="textarea" id="about" rows="11" placeholder="${esc(ex)}"></textarea></div>
        <button class="btn btn-primary btn-lg" id="go">${icon('sparkles', 18)} Write my resume</button>
        <button class="btn btn-ghost" id="skip-ai">Skip. I will type it myself</button>`;
      $('#go', el).addEventListener('click', (e) => go(e.currentTarget));
      $('#skip-ai', el).addEventListener('click', () => { st.mode = 'scratch'; go(); });
    } else if (st.mode === 'upload') {
      el.innerHTML = `<h3>3. Upload your resume</h3><p>PDF, Word or TXT file, up to 4 MB. Your file is read in memory and not stored.</p>
        <label class="drop" id="drop">${icon('cloud', 40)}<p><b>Drag &amp; drop your file here</b><br><span class="muted">or click to browse</span></p><input type="file" id="file" accept=".pdf,.docx,.txt" hidden></label>
        <p id="fname" class="muted"></p><div class="progress hidden" id="prog"><i></i></div>
        <button class="btn btn-primary btn-lg" id="go" disabled title="Choose a file first">${icon('sparkles', 18)} Upload and improve</button>`;
      const drop = $('#drop', el);
      const setFile = (f) => {
        if (f && (!/\.(pdf|docx|txt)$/i.test(f.name) || f.size > 4 * 1024 * 1024)) { toast(!/\.(pdf|docx|txt)$/i.test(f.name) ? 'Please choose a PDF, DOCX or TXT file.' : 'That file is over 4 MB. Please choose a smaller one.', 'error', 5000); f = null; }
        st.file = f; $('#fname', el).textContent = f ? `Selected: ${f.name}` : ''; $('#go', el).disabled = !f; };
      $('#file', el).addEventListener('change', (e) => setFile(e.target.files[0]));
      ['dragover', 'dragenter'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add('over'); }));
      ['dragleave', 'drop'].forEach((t) => drop.addEventListener(t, () => drop.classList.remove('over')));
      drop.addEventListener('drop', (e) => { e.preventDefault(); setFile(e.dataTransfer.files[0]); });
      $('#go', el).addEventListener('click', (e) => go(e.currentTarget));
    } else {
      el.innerHTML = `<h3>3. All set</h3><p>We will open the editor for you. You can ask AI for help on any box.</p>
        <button class="btn btn-primary btn-lg" id="go">Open the editor ${icon('arrowRight', 18)}</button>`;
      $('#go', el).addEventListener('click', () => go());
    }
  };

  async function go(btn) {
    st.job = $('#job', view).value.trim();
    st.jd = $('#jd', view).value.trim();
    const title = st.job ? `${st.job} Resume` : 'My Resume';
    const base = { title, targetJob: st.job, experienceLevel: st.level };

    if (st.mode === 'scratch') {
      const r = createResume(base);
      r.jobDescription = st.jd;
      saveResume(r);
      location.hash = `#/editor/${r.id}`;
      return;
    }

    if (st.mode === 'ai') {
      const about = $('#about', view).value.trim();
      if (about.length < 40) { toast('Please write a bit more about yourself (at least a few lines).', 'error'); return; }
      const data = await busy(btn, () => ai('generate-resume', { about, experienceLevel: st.level, targetJob: st.job }), 'Writing your resume…', { tips: ['Reading what you wrote…', 'Picking strong action words…', 'Writing your summary…', 'Putting everything in order…'] });
      if (!data) return;
      finish(base, data);
    }

    if (st.mode === 'upload') {
      const prog = $('#prog', view);
      prog.classList.remove('hidden');
      const bar = $('i', prog);
      const data = await busy(btn, async () => {
        bar.style.width = '25%';
        const { text } = await extractFile(st.file);
        bar.style.width = '60%';
        const parsed = await ai('parse-resume', { text });
        bar.style.width = '100%';
        return parsed;
      }, 'Reading your resume…');
      if (!data) { prog.classList.add('hidden'); return; }
      finish({ ...base, title: st.job ? base.title : `${data.personal?.fullName?.split(' ')[0] || 'Imported'} Resume` }, data);
    }
  }

  function finish(base, data) {
    const r = createResume(base);
    applyStructured(r, data);
    r.jobDescription = st.jd;
    r.sectionOrder = orderFor(st.level);
    r.pending = {
      suggestedSkills: (data.suggestedSkills || []).slice(0, 12),
      questions: (data.missingInfo || []).slice(0, 6),
    };
    saveResume(r);
    toast(st.mode === 'upload' ? 'Resume imported — review each section' : 'Your resume draft is ready!');
    location.hash = `#/editor/${r.id}`;
  }

  const drawOther = () => {
    const others = MODES.filter((m) => m.id !== st.mode);
    $('#modes', view).innerHTML = `<span>Other ways to start:</span>${others.map((m) => `<button class="btn" type="button" data-mode="${m.id}">${icon(m.icon, 18)} ${m.title}</button>`).join('')}`;
    $$('[data-mode]', view).forEach((b) => b.addEventListener('click', () => { st.mode = b.dataset.mode; drawOther(); drawStep4(); $('#step4', view).scrollIntoView({ behavior: 'smooth', block: 'center' }); }));
  };
  drawOther();
  $$('[data-level]', view).forEach((b) => b.addEventListener('click', () => {
    st.level = b.dataset.level;
    $$('[data-level]', view).forEach((x) => x.classList.toggle('on', x === b));
    if (st.mode === 'ai') { const a = $('#about', view); const v = a.value; drawStep4(); $('#about', view).value = v; }
  }));
  $$('[data-job]', view).forEach((b) => b.addEventListener('click', () => {
    $('#job', view).value = b.dataset.job;
    $$('[data-job]', view).forEach((x) => x.classList.toggle('on', x === b));
  }));
  $('#jd-fetch', view).addEventListener('click', async (e) => {
    const url = $('#jd-url', view).value.trim();
    if (!url) return;
    const text = await busy(e.currentTarget, () => fetchJob(url), 'Fetching…');
    if (text) { $('#jd', view).value = text; toast('Job description fetched — check it looks right'); }
  });
  drawStep4();
}
