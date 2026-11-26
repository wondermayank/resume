// Resume strength meter: a simple 0-100 score plus ONE clear next step.
import { runAtsChecks } from './ats.js';
import { plainText } from './render.js';

const WEAK = /^(responsible|worked|helped|did|handled|involved|assisted|participated|duties|tasked|i\b|my\b|we\b)/i;
const words = (s) => String(s || '').trim().split(/\s+/).filter(Boolean).length;
const clipTxt = (s) => (s.length > 70 ? `${s.slice(0, 67)}…` : s);

function bulletsOf(r) {
  const out = [];
  for (const key of ['experience', 'internships', 'projects']) {
    for (const e of r.sections?.[key] || []) for (const b of e.bullets || []) if (String(b).trim()) out.push({ key, text: String(b).trim() });
  }
  return out;
}

export function resumeStrength(r) {
  const p = r.personal || {};
  const S = r.sections || {};
  const items = [];
  const add = (id, weight, ratio, next, go) => items.push({ id, weight, ratio: Math.max(0, Math.min(1, ratio)), next, go });

  const need = [['fullName', 'name'], ['email', 'email'], ['phone', 'phone number'], ['location', 'city']].filter(([k]) => !String(p[k] || '').trim());
  add('contact', 15, (4 - need.length) / 4, `Add your ${need.map((n) => n[1]).slice(0, 2).join(' and ')} in Personal Info.`, 'personal');

  const sw = words(r.summary);
  add('summary', 10, sw === 0 ? 0 : sw < 25 ? 0.5 : sw > 90 ? 0.6 : 1, sw === 0 ? 'Write a short summary: 3 or 4 lines about you.' : sw < 25 ? 'Make your summary a little longer (3 or 4 lines).' : 'Make your summary shorter (under 80 words).', 'summary');

  const bl = bulletsOf(r);
  if (!bl.length) add('bullets', 25, 0, 'Add 2 or 3 lines about what you did in a job, internship or project.', S.experience?.length || !S.projects?.length ? 'experience' : 'projects');
  else {
    const weak = bl.find((b) => WEAK.test(b.text));
    const noNum = bl.find((b) => !/\d|\[(x%?|number|[^\]]*)\]/i.test(b.text));
    const long = bl.find((b) => words(b.text) > 30 || words(b.text) < 5);
    const weakRatio = bl.filter((b) => WEAK.test(b.text)).length / bl.length;
    const numRatio = bl.filter((b) => /\d|\[/.test(b.text)).length / bl.length;
    const lenRatio = bl.filter((b) => words(b.text) <= 30 && words(b.text) >= 5).length / bl.length;
    const ratio = 0.35 * (1 - weakRatio) + 0.4 * Math.min(1, numRatio / 0.5) + 0.25 * lenRatio;
    const pick = numRatio < 0.5 && noNum ? [`Add a number to this line: "${clipTxt(noNum.text)}"`, noNum.key] : weak ? [`Start this line with a strong verb (like Led or Built): "${clipTxt(weak.text)}"`, weak.key] : long ? [`Make this line short and clear: "${clipTxt(long.text)}"`, long.key] : [`Add one more result with a number: "${clipTxt(bl[0].text)}"`, bl[0].key];
    add('bullets', 25, ratio, pick[0], pick[1]);
  }

  const hasEdu = (S.education || []).some((e) => e.degree || e.institution);
  add('education', 10, hasEdu ? 1 : 0, 'Add your education: course, college and year.', 'education');

  const skills = (S.skills || []).flatMap((x) => (typeof x === 'string' ? [x] : x?.items || x?.name || [])).length || (S.skills || []).length;
  add('skills', 10, skills >= 6 ? 1 : skills / 6, 'Add at least 6 skills or tools you know.', 'skills');

  const proof = ['certifications', 'achievements', 'projects'].some((k) => (S[k] || []).length);
  add('proof', 5, proof ? 1 : 0, 'Add a course, award or project to show proof.', 'achievements');

  add('links', 5, p.linkedin || p.website || p.github ? 1 : 0, 'Add your LinkedIn (or GitHub) link.', 'personal');

  const ph = bl.find((b) => /\[(x%?|number|[^\]]*)\]/i.test(b.text));
  add('clean', 5, ph ? 0 : 1, ph ? `Fill the blank [ ] with a real number, or delete it: "${clipTxt(ph.text)}"` : '', ph?.key || 'experience');

  const wc = words(plainText(r));
  add('length', 5, wc < 120 ? wc / 120 : wc > 750 ? 0.6 : 1, wc < 120 ? 'Add more detail. Your resume is very short.' : 'Make your resume shorter. Keep it to 1 or 2 pages.', 'experience');

  let ats = 0.7; try { ats = runAtsChecks(r).score / 100; } catch (e) { /* ignore */ }
  add('ats', 10, ats, 'Open the ATS check and fix the items marked red or yellow.', 'ats');

  const score = Math.round(items.reduce((a, i) => a + i.weight * i.ratio, 0));
  const gap = items.filter((i) => i.ratio < 0.99 && i.next).sort((a, b) => b.weight * (1 - b.ratio) - a.weight * (1 - a.ratio))[0];
  const label = score < 40 ? 'Just started' : score < 65 ? 'Good start' : score < 85 ? 'Strong' : 'Excellent';
  return { score, label, next: gap ? { text: gap.next, go: gap.go } : null };
}
