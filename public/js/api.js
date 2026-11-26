import { API_BASE } from './config.js';

// Thin client for the Wonder Resume backend. The browser never sees the AI key.
const friendly = (status, msg) => {
  if (status === 429) return 'You are going a little fast. Please wait a minute and try again.';
  if (status === 413) return 'That file is too large. Please use a file under 4 MB.';
  if (status === 415 || status === 400 && /file|type/i.test(msg || '')) return msg || 'That file type is not supported. Use PDF, DOCX or TXT.';
  if (status === 401 || status === 403) return 'Request blocked. Please refresh the page and try again.';
  if (status >= 500) return 'Something went wrong on our side. Please try again in a moment.';
  return msg || `Something went wrong (${status}). Please try again.`;
};

async function request(url, body, { raw = false } = {}) {
  if (!navigator.onLine) throw new Error('You appear to be offline. Check your internet and try again.');
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 65000);
  let res;
  try {
    res = await fetch(url, {
      method: 'POST',
      signal: ctl.signal,
      headers: body instanceof FormData ? { 'X-Wonder-Resume': '1' } : { 'Content-Type': 'application/json', 'X-Wonder-Resume': '1' },
      credentials: 'same-origin',
      body: body instanceof FormData ? body : JSON.stringify(body || {}),
    });
  } catch (e) {
    throw new Error(e.name === 'AbortError' ? 'This is taking too long. Please try again.' : 'Could not reach Wonder Resume. Check your connection and try again.');
  } finally {
    clearTimeout(timer);
  }
  if (!res.ok) {
    let msg = '';
    try { msg = (await res.json()).error || ''; } catch { /* ignore */ }
    throw new Error(friendly(res.status, msg));
  }
  return raw ? res : res.json();
}

// Strip the photo before sending a resume to the AI (privacy + payload size).
const lean = (resume) => (resume ? { ...resume, personal: { ...resume.personal, photo: '' }, ats: undefined } : resume);

export const ai = (endpoint, payload = {}) => {
  const body = { ...payload };
  if (body.resume) body.resume = lean(body.resume);
  return request(`${API_BASE}/api/ai/${endpoint}`, body).then((d) => d.result);
};

export const fetchJob = (url) => request(`${API_BASE}/api/ai/fetch-job`, { url }).then((d) => d.text);

export async function extractFile(file) {
  const fd = new FormData();
  fd.append('file', file);
  return request(`${API_BASE}/api/files/extract`, fd);
}

export async function downloadDocx(resume, fileName) {
  const res = await request(`${API_BASE}/api/files/export/docx`, { resume: lean(resume), fileName }, { raw: true });
  saveBlob(await res.blob(), `${fileName}.docx`);
}

export async function downloadPdf(resume, fileName) {
  const res = await request(`${API_BASE}/api/files/export/pdf`, { resume: lean(resume), fileName }, { raw: true });
  saveBlob(await res.blob(), `${fileName}.pdf`);
}

// Instagram / Facebook / other in-app browsers usually block file downloads.
export const inAppBrowser = () => /Instagram|FBAN|FBAV|FB_IAB|Line\/|Snapchat|; wv\)/i.test(navigator.userAgent);

export async function downloadCoverLetter(letter, name) {
  const res = await request(`${API_BASE}/api/files/export/cover-letter`, { letter, name }, { raw: true });
  saveBlob(await res.blob(), `${name || 'Cover'} Cover Letter.docx`);
}

export function saveBlob(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
