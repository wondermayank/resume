// Wonder Resume: design-system header, footer, theme toggle, intro.js tour.
import { icon, esc } from './ui.js';

const SV = (d, s = 20) => `<svg width="${s}" height="${s}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">${d}</svg>`;
const I = {
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  spark: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15.5v4M17 17.5h4"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 8 8 6 8-6"/>',
  bell: '<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  tour: '<path d="m3 11 18-8-8 18-2-8z"/>',
  side: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/>',
};

export function siteHeader(name = '') {
  const item = (inner, attrs = '') => `<${attrs.includes('href') ? 'a' : 'button type="button"'} class="wm-mi" role="menuitem" ${attrs}>${inner}`;
  const close = (attrs) => (attrs.includes('href') ? '</a>' : '</button>');
  const mi = (ic, label, attrs, sub = '') => `${item(`<span class="wm-mi-ic">${SV(I[ic])}</span><span class="wm-mi-t"><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</span>`, attrs)}${close(attrs)}`;
  return `<header class="wm-nav" id="wm-nav"><div class="wm-wrap">
    <a class="wm-brand" href="#/" aria-label="Wonder Resume home"><span class="wm-brand-mark"><img src="img/logo.svg" alt="" width="32" height="32"></span>
      <span class="wm-brand-text"><span class="wm-brand-name">Wonder<span class="wm-brand-accent">Resume</span></span><span class="wm-brand-by">by wondermayank</span></span></a>
    <div class="wm-nav-right">
      <button class="theme-btn" id="themeBtn" type="button" aria-label="Switch light or dark mode" title="Light / dark">
        <svg id="themeIconSun" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M4.2 4.2l1.7 1.7M18.1 18.1l1.7 1.7M2.5 12h2.4M19.1 12h2.4M4.2 19.8l1.7-1.7M18.1 5.9l1.7-1.7"/></svg>
        <svg id="themeIconMoon" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8" viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z"/></svg>
      </button>
      <button class="ham-btn" id="wm-ham" type="button" aria-label="Open menu" aria-haspopup="true" aria-expanded="false" aria-controls="wm-menu"><svg class="ham-icon" aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2" viewBox="0 0 24 24"><path class="ham-top" d="M3 6h18"/><path class="ham-mid" d="M3 12h18"/><path class="ham-bot" d="M3 18h18"/></svg></button>
    </div>
    <div class="wm-menu" id="wm-menu" role="menu" aria-label="Main menu">
      <button class="wm-mi wm-mi-user" id="user-chip" type="button" role="menuitem"><span class="avatar">${esc((name || 'U')[0].toUpperCase())}</span><span class="wm-mi-t"><b>${esc(name || 'Guest')}</b><small>Your profile</small></span></button>
      ${mi('home', 'Home', 'href="#/"', 'Dashboard')}
      ${mi('spark', 'New resume', 'href="#/new?mode=ai"', 'Build with AI')}
      ${mi('tour', 'Take a tour', 'id="tour-btn"', 'See how it works')}
      ${mi('bell', 'Notifications', 'id="bell"', 'Tips and reminders')}
      ${mi('mail', 'Contact', 'href="https://wondermayank.in/contact" target="_blank" rel="noopener noreferrer"', 'Say hello')}
      <span class="install-item" id="install-item" hidden>${mi('spark', 'Install app', 'id="install-btn"', 'Open it like an app, even offline')}</span>
      <span class="wm-mi-mobile">${mi('side', 'Open sidebar', 'id="side-btn"', 'All pages and AI tools')}</span>
    </div></div></header>`;
}

export function bindHeader() {
  const ham = document.getElementById('wm-ham'); const menu = document.getElementById('wm-menu');
  if (!ham || !menu || ham.dataset.bound) return;
  ham.dataset.bound = '1';
  const set = (open) => { menu.classList.toggle('open', open); ham.setAttribute('aria-expanded', String(open)); };
  ham.addEventListener('click', (e) => { e.stopPropagation(); set(!menu.classList.contains('open')); });
  menu.addEventListener('click', (e) => { if (e.target.closest('.wm-mi')) set(false); });
  document.addEventListener('click', (e) => { if (!menu.contains(e.target)) set(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  let deferred = null;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; document.getElementById('install-item')?.removeAttribute('hidden'); });
  document.getElementById('install-btn')?.addEventListener('click', async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice.catch(() => {}); deferred = null; document.getElementById('install-item')?.setAttribute('hidden', ''); });
  const side = document.getElementById('side-btn');
  if (side) side.addEventListener('click', () => document.getElementById('sidebar')?.classList.toggle('open'));
}

/* Offline banner + catch-all for unexpected errors */
export function bindSafety(toast) {
  if (window.__wmSafety) return; window.__wmSafety = true;
  const bar = document.createElement('div'); bar.id = 'wm-offline'; bar.setAttribute('role', 'alert'); bar.hidden = true;
  bar.textContent = 'You are offline. Your resume is saved on this device. AI features need internet.';
  document.body.appendChild(bar);
  const sync = () => { bar.hidden = navigator.onLine; };
  addEventListener('online', () => { sync(); toast('You are back online.', 'ok'); }); addEventListener('offline', sync); sync();
  addEventListener('unhandledrejection', (e) => { console.error(e.reason); toast('Something did not work. Please try again.', 'error', 5000); e.preventDefault(); });
}

// Compact brand for the editor's own top bar.
export const miniBrand = () => `<a class="wm-brand" href="#/" aria-label="Wonder Resume home"><span class="wm-brand-mark"><img src="img/logo.svg" alt="" width="32" height="32"></span><span class="wm-brand-text"><span class="wm-brand-name">Wonder<span class="wm-brand-accent">Resume</span></span><span class="wm-brand-by">by wondermayank</span></span></a>`;

export function siteFooter() {
  return `<footer class="wmf">
<svg aria-hidden="true" focusable="false" height="0" style="position:absolute" width="0">
<defs>
<symbol id="i-instagram" viewBox="0 0 2500 2500"><defs><radialGradient id="ig-grad-a" cx="332.14" cy="2511.81" r="3263.54" gradientUnits="userSpaceOnUse"><stop offset=".09" stop-color="#fa8f21"/><stop offset=".78" stop-color="#d82d7e"/></radialGradient><radialGradient id="ig-grad-b" cx="1516.14" cy="2623.81" r="2572.12" gradientUnits="userSpaceOnUse"><stop offset=".64" stop-color="#8c3aaa" stop-opacity="0"/><stop offset="1" stop-color="#8c3aaa"/></radialGradient></defs><path d="M833.4,1250c0-230.11,186.49-416.7,416.6-416.7s416.7,186.59,416.7,416.7-186.59,416.7-416.7,416.7S833.4,1480.11,833.4,1250m-225.26,0c0,354.5,287.36,641.86,641.86,641.86S1891.86,1604.5,1891.86,1250,1604.5,608.14,1250,608.14,608.14,895.5,608.14,1250M1767.27,582.69a150,150,0,1,0,150.06-149.94h-0.06a150.07,150.07,0,0,0-150,149.94M745,2267.47c-121.87-5.55-188.11-25.85-232.13-43-58.36-22.72-100-49.78-143.78-93.5s-70.88-85.32-93.5-143.68c-17.16-44-37.46-110.26-43-232.13-6.06-131.76-7.27-171.34-7.27-505.15s1.31-373.28,7.27-505.15c5.55-121.87,26-188,43-232.13,22.72-58.36,49.78-100,93.5-143.78s85.32-70.88,143.78-93.5c44-17.16,110.26-37.46,232.13-43,131.76-6.06,171.34-7.27,505-7.27s373.28,1.31,505.15,7.27c121.87,5.55,188,26,232.13,43,58.36,22.62,100,49.78,143.78,93.5s70.78,85.42,93.5,143.78c17.16,44,37.46,110.26,43,232.13,6.06,131.87,7.27,171.34,7.27,505.15s-1.21,373.28-7.27,505.15c-5.55,121.87-25.95,188.11-43,232.13-22.72,58.36-49.78,100-93.5,143.68s-85.42,70.78-143.78,93.5c-44,17.16-110.26,37.46-232.13,43-131.76,6.06-171.34,7.27-505.15,7.27s-373.28-1.21-505-7.27M734.65,7.57c-133.07,6.06-224,27.16-303.41,58.06C349,97.54,279.38,140.35,209.81,209.81S97.54,349,65.63,431.24c-30.9,79.46-52,170.34-58.06,303.41C1.41,867.93,0,910.54,0,1250s1.41,382.07,7.57,515.35c6.06,133.08,27.16,223.95,58.06,303.41,31.91,82.19,74.62,152,144.18,221.43S349,2402.37,431.24,2434.37c79.56,30.9,170.34,52,303.41,58.06C868,2498.49,910.54,2500,1250,2500s382.07-1.41,515.35-7.57c133.08-6.06,223.95-27.16,303.41-58.06,82.19-32,151.86-74.72,221.43-144.18s112.18-139.24,144.18-221.43c30.9-79.46,52.1-170.34,58.06-303.41,6.06-133.38,7.47-175.89,7.47-515.35s-1.41-382.07-7.47-515.35c-6.06-133.08-27.16-224-58.06-303.41-32-82.19-74.72-151.86-144.18-221.43S2150.95,97.54,2068.86,65.63c-79.56-30.9-170.44-52.1-303.41-58.06C1632.17,1.51,1589.56,0,1250.1,0S868,1.41,734.65,7.57" fill="url(#ig-grad-a)"/><path d="M833.4,1250c0-230.11,186.49-416.7,416.6-416.7s416.7,186.59,416.7,416.7-186.59,416.7-416.7,416.7S833.4,1480.11,833.4,1250m-225.26,0c0,354.5,287.36,641.86,641.86,641.86S1891.86,1604.5,1891.86,1250,1604.5,608.14,1250,608.14,608.14,895.5,608.14,1250M1767.27,582.69a150,150,0,1,0,150.06-149.94h-0.06a150.07,150.07,0,0,0-150,149.94M745,2267.47c-121.87-5.55-188.11-25.85-232.13-43-58.36-22.72-100-49.78-143.78-93.5s-70.88-85.32-93.5-143.68c-17.16-44-37.46-110.26-43-232.13-6.06-131.76-7.27-171.34-7.27-505.15s1.31-373.28,7.27-505.15c5.55-121.87,26-188,43-232.13,22.72-58.36,49.78-100,93.5-143.78s85.32-70.88,143.78-93.5c44-17.16,110.26-37.46,232.13-43,131.76-6.06,171.34-7.27,505-7.27s373.28,1.31,505.15,7.27c121.87,5.55,188,26,232.13,43,58.36,22.62,100,49.78,143.78,93.5s70.78,85.42,93.5,143.78c17.16,44,37.46,110.26,43,232.13,6.06,131.87,7.27,171.34,7.27,505.15s-1.21,373.28-7.27,505.15c-5.55,121.87-25.95,188.11-43,232.13-22.72,58.36-49.78,100-93.5,143.68s-85.42,70.78-143.78,93.5c-44,17.16-110.26,37.46-232.13,43-131.76,6.06-171.34,7.27-505.15,7.27s-373.28-1.21-505-7.27M734.65,7.57c-133.07,6.06-224,27.16-303.41,58.06C349,97.54,279.38,140.35,209.81,209.81S97.54,349,65.63,431.24c-30.9,79.46-52,170.34-58.06,303.41C1.41,867.93,0,910.54,0,1250s1.41,382.07,7.57,515.35c6.06,133.08,27.16,223.95,58.06,303.41,31.91,82.19,74.62,152,144.18,221.43S349,2402.37,431.24,2434.37c79.56,30.9,170.34,52,303.41,58.06C868,2498.49,910.54,2500,1250,2500s382.07-1.41,515.35-7.57c133.08-6.06,223.95-27.16,303.41-58.06,82.19-32,151.86-74.72,221.43-144.18s112.18-139.24,144.18-221.43c30.9-79.46,52.1-170.34,58.06-303.41,6.06-133.38,7.47-175.89,7.47-515.35s-1.41-382.07-7.47-515.35c-6.06-133.08-27.16-224-58.06-303.41-32-82.19-74.72-151.86-144.18-221.43S2150.95,97.54,2068.86,65.63c-79.56-30.9-170.44-52.1-303.41-58.06C1632.17,1.51,1589.56,0,1250.1,0S868,1.41,734.65,7.57" fill="url(#ig-grad-b)"/></symbol>
<symbol id="i-youtube" viewBox="0 0 256 180"><path fill="red" d="M250.346 28.075A32.18 32.18 0 0 0 227.69 5.418C207.824 0 127.87 0 127.87 0S47.912.164 28.046 5.582A32.18 32.18 0 0 0 5.39 28.24c-6.009 35.298-8.34 89.084.165 122.97a32.18 32.18 0 0 0 22.656 22.657c19.866 5.418 99.822 5.418 99.822 5.418s79.955 0 99.82-5.418a32.18 32.18 0 0 0 22.657-22.657c6.338-35.348 8.291-89.1-.164-123.134"/><path fill="#fff" d="m102.421 128.06l66.328-38.418l-66.328-38.418z"/></symbol>
<symbol id="i-x" viewBox="0 0 512 512"><path fill="currentColor" d="M389.2 48h70.6L305.6 224.2L487 464H345L233.7 318.6L106.5 464H35.8l164.9-188.5L26.8 48h145.6l100.5 132.9zm-24.8 373.8h39.1L151.1 88h-42z"/></symbol>
<symbol id="i-reddit" viewBox="0 0 256 256"><circle cx="128" cy="128" r="128" fill="#ff4500"/><path fill="#fff" d="M213.15 129.22c0-10.376-8.391-18.617-18.617-18.617a18.74 18.74 0 0 0-12.97 5.189c-12.818-9.157-30.368-15.107-49.9-15.87l8.544-39.981l27.773 5.95c.307 7.02 6.104 12.667 13.278 12.667c7.324 0 13.275-5.95 13.275-13.278c0-7.324-5.95-13.275-13.275-13.275c-5.188 0-9.768 3.052-11.904 7.478l-30.976-6.562c-.916-.154-1.832 0-2.443.458c-.763.458-1.22 1.22-1.371 2.136l-9.464 44.558c-19.837.612-37.692 6.562-50.662 15.872a18.74 18.74 0 0 0-12.971-5.188c-10.377 0-18.617 8.391-18.617 18.617c0 7.629 4.577 14.037 10.988 16.939a33.6 33.6 0 0 0-.458 5.646c0 28.686 33.42 52.036 74.621 52.036c41.202 0 74.622-23.196 74.622-52.036a35 35 0 0 0-.458-5.646c6.408-2.902 10.985-9.464 10.985-17.093M85.272 142.495c0-7.324 5.95-13.275 13.278-13.275c7.324 0 13.275 5.95 13.275 13.275s-5.95 13.278-13.275 13.278c-7.327.15-13.278-5.953-13.278-13.278m74.317 35.251c-9.156 9.157-26.553 9.768-31.588 9.768c-5.188 0-22.584-.765-31.59-9.768c-1.371-1.373-1.371-3.51 0-4.883c1.374-1.371 3.51-1.371 4.884 0c5.8 5.8 18.008 7.782 26.706 7.782s21.058-1.983 26.704-7.782c1.374-1.371 3.51-1.371 4.884 0c1.22 1.373 1.22 3.51 0 4.883m-2.443-21.822c-7.325 0-13.275-5.95-13.275-13.275s5.95-13.275 13.275-13.275c7.327 0 13.277 5.95 13.277 13.275c0 7.17-5.95 13.275-13.277 13.275"/></symbol>
<symbol id="i-telegram" viewBox="0 0 256 256"><defs><linearGradient id="tg-grad" x1="50%" x2="50%" y1="0%" y2="100%"><stop offset="0%" stop-color="#2aabee"/><stop offset="100%" stop-color="#229ed9"/></linearGradient></defs><path fill="url(#tg-grad)" d="M128 0C94.06 0 61.48 13.494 37.5 37.49A128.04 128.04 0 0 0 0 128c0 33.934 13.5 66.514 37.5 90.51C61.48 242.506 94.06 256 128 256s66.52-13.494 90.5-37.49c24-23.996 37.5-56.576 37.5-90.51s-13.5-66.514-37.5-90.51C194.52 13.494 161.94 0 128 0"/><path fill="#fff" d="M57.94 126.648q55.98-24.384 74.64-32.152c35.56-14.786 42.94-17.354 47.76-17.441c1.06-.017 3.42.245 4.96 1.49c1.28 1.05 1.64 2.47 1.82 3.467c.16.996.38 3.266.2 5.038c-1.92 20.24-10.26 69.356-14.5 92.026c-1.78 9.592-5.32 12.808-8.74 13.122c-7.44.684-13.08-4.912-20.28-9.63c-11.26-7.386-17.62-11.982-28.56-19.188c-12.64-8.328-4.44-12.906 2.76-20.386c1.88-1.958 34.64-31.748 35.26-34.45c.08-.338.16-1.598-.6-2.262c-.74-.666-1.84-.438-2.64-.258c-1.14.256-19.12 12.152-54 35.686c-5.1 3.508-9.72 5.218-13.88 5.128c-4.56-.098-13.36-2.584-19.9-4.708c-8-2.606-14.38-3.984-13.82-8.41c.28-2.304 3.46-4.662 9.52-7.072"/></symbol>
</defs>
</svg>

<div class="wmf-wrap">
<div class="wmf-grid">
<div class="wmf-brand-col">
<a aria-label="WonderMayank home" class="wmf-brand" href="https://wondermayank.in/">
<span class="wmf-mark"><img alt="WonderMayank logo" decoding="async" height="36" loading="lazy" src="img/logo.svg" width="36"></span>
<span class="wmf-brand-text">
<span class="wmf-brand-name">Wonder<span class="wmf-accent">Mayank</span></span>
<span class="wmf-brand-by">Web Developer &amp; Creator</span>
</span>
</a>
<p class="wmf-desc">Wonder Resume is a free ATS resume builder for Indian students and job seekers. Part of the Wondermayank tool hub.</p>
<a aria-label="Meet Tiny and Byte, the Wondermayank mascots" class="wmf-mascot" href="https://wondermayank.in/mascot/">
<img alt="Tiny and Byte, the Wondermayank mascots" decoding="async" height="40" loading="lazy" src="https://wondermayank.in/mascot/img/duo-thumb.webp" width="72">
<span><b>Meet Tiny &amp; Byte</b><small>Our mascots</small></span>
</a>
<div class="wmf-social">
<div>
<div class="wmf-social-label">Wondermayank</div>
<div class="wmf-social-row">
<a aria-label="Wondermayank on Instagram" class="wmf-social-btn" href="https://www.instagram.com/wondermayank" rel="noopener noreferrer" target="_blank" title="Instagram"><svg aria-hidden="true"><use href="#i-instagram"></use></svg></a>
<a aria-label="Wondermayank on YouTube" class="wmf-social-btn" href="https://www.youtube.com/@wondermayank" rel="noopener noreferrer" target="_blank" title="YouTube"><svg aria-hidden="true"><use href="#i-youtube"></use></svg></a>
<a aria-label="Wondermayank on X" class="wmf-social-btn" href="https://x.com/wondermayankx" rel="noopener noreferrer" target="_blank" title="X"><svg aria-hidden="true"><use href="#i-x"></use></svg></a>
<a aria-label="Wondermayank on Reddit" class="wmf-social-btn" href="https://www.reddit.com/user/wondermayankx" rel="noopener noreferrer" target="_blank" title="Reddit"><svg aria-hidden="true"><use href="#i-reddit"></use></svg></a>
<a aria-label="Wondermayank on Telegram" class="wmf-social-btn" href="https://t.me/wondermayank" rel="noopener noreferrer" target="_blank" title="Telegram"><svg aria-hidden="true"><use href="#i-telegram"></use></svg></a>
</div>
</div>
<div>
<div class="wmf-social-label">ThunderStudy</div>
<div class="wmf-social-row">
<a aria-label="ThunderStudy on Instagram" class="wmf-social-btn" href="https://www.instagram.com/thunderstudyx" rel="noopener noreferrer" target="_blank" title="Instagram"><svg aria-hidden="true"><use href="#i-instagram"></use></svg></a>
<a aria-label="ThunderStudy on YouTube" class="wmf-social-btn" href="https://www.youtube.com/@thunderstudy_official" rel="noopener noreferrer" target="_blank" title="YouTube"><svg aria-hidden="true"><use href="#i-youtube"></use></svg></a>
<a aria-label="ThunderStudy on X" class="wmf-social-btn" href="https://x.com/thunderstudyx" rel="noopener noreferrer" target="_blank" title="X"><svg aria-hidden="true"><use href="#i-x"></use></svg></a>
<a aria-label="ThunderStudy on Reddit" class="wmf-social-btn" href="https://www.reddit.com/user/thunderstudyx" rel="noopener noreferrer" target="_blank" title="Reddit"><svg aria-hidden="true"><use href="#i-reddit"></use></svg></a>
<a aria-label="ThunderStudy on Telegram" class="wmf-social-btn" href="https://t.me/thunderstudy" rel="noopener noreferrer" target="_blank" title="Telegram"><svg aria-hidden="true"><use href="#i-telegram"></use></svg></a>
</div>
</div>
</div>
</div>
<nav aria-label="ThunderStudy">
<h2 class="wmf-title">ThunderStudy</h2>
<ul class="wmf-links">
<li><a href="https://thunderstudy.indevs.in/">ThunderStudy</a></li>
<li><a href="https://thundertest.indevs.in/">CBT Mock</a></li>
<li><a aria-label="ThunderStudy blog" href="https://blog.thunderstudy.indevs.in/">Blog</a></li>
<li><a aria-label="ThunderStudy AI home" href="https://ai.thunderstudy.indevs.in/">AI</a></li>
</ul>
</nav>
<nav aria-label="Support">
<h2 class="wmf-title">Support</h2>
<ul class="wmf-links">
<li><a aria-label="Wondermayank FAQ" href="https://wondermayank.in/faq">FAQ</a></li>
<li><a aria-label="Email Wondermayank" href="https://wondermayank.in/mail">Mail</a></li>
<li><a href="https://wondermayank.in/contact">Contact</a></li>
<li><a href="https://wondermayank.in/copyright">Copyright</a></li>
<li><a href="https://wondermayank.in/legal">Legal</a></li>
</ul>
</nav>
<nav aria-label="wondermayank">
<h2 class="wmf-title">wondermayank</h2>
<ul class="wmf-links">
<li><a href="https://make.wondermayank.in/">Vibecoding</a></li>
<li><a href="https://project.wondermayank.in/">Useful Projects</a></li>
<li><a href="https://wondermayank.in/">Portfolio</a></li>
<li><a href="https://wondermayank.in/about">About</a></li>
<li><a href="https://wondermayank.in/new">New</a></li>
<li><a href="https://wondermayank.in/mascot/">Mascot</a></li>
<li><a aria-label="Wondermayank blog" href="https://blog.wondermayank.indevs.in/">Blog</a></li>
</ul>
</nav>
</div>
</div>
<div class="wmf-bottom">
<div class="wmf-wrap wmf-bottom-inner">
<div class="wmf-copy">&copy; ${new Date().getFullYear()} WonderMayank. All rights reserved.</div>
<nav aria-label="Legal" class="wmf-legal">
<a href="https://wondermayank.in/cookies">Cookies</a>
<a href="https://wondermayank.in/terms">Terms</a>
<a href="https://wondermayank.in/privacy">Privacy</a>
<a href="https://wondermayank.in/disclaimer">Disclaimer</a>
<a href="https://wondermayank.in/sitemap">Sitemap</a>
</nav>
</div>
</div>
</footer>`;
}

/* ---------- theme (light = blue/violet, dark = purple; never follows the OS) ---------- */
export function bindTheme() {
  const b = document.getElementById('themeBtn');
  if (!b || b.dataset.bound) return;
  b.dataset.bound = '1';
  b.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    const apply = () => {
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked */ }
    };
    if (document.startViewTransition) document.startViewTransition(apply); else apply();
  });
}

/* ---------- intro.js tour ---------- */
const SEEN = 'wr_tour_seen';
const STEPS = [
  { sel: '.wm-brand', title: 'Welcome to Wonder Resume', text: 'Build an ATS-friendly resume for free. This quick tour shows where everything lives.' },
  { sel: '.quick-card.featured', title: 'Create a resume', text: 'Start here. Describe yourself in plain words and AI drafts your resume. It never invents facts.' },
  { sel: '.quick', title: 'Four fast ways to start', text: 'Upload an old resume, tailor one to a job, or check your ATS score.' },
  { sel: '#sidebar .nav', title: 'Your menu', text: 'Switch between My Resumes, Templates, Job Optimiser and the ATS Checker.' },
  { sel: '#tools-toggle', title: 'More tools', text: 'Open this for the cover letter, LinkedIn and interview helpers.' },
  { sel: '#themeBtn', title: 'Light and dark', text: 'Switch the look any time. Your choice is remembered.' },
  { sel: '#tour-btn', title: 'Need this again?', text: 'Tap this button whenever you want to replay the tour.' },
];
const visible = (el) => el && el.getClientRects().length > 0;

export function startTour() {
  if (typeof window.introJs !== 'function') return;
  const steps = STEPS.map((s) => ({ el: document.querySelector(s.sel), title: s.title, intro: s.text }))
    .filter((s) => visible(s.el)).map((s) => ({ element: s.el, title: s.title, intro: s.intro }));
  if (!steps.length) return;
  const t = window.introJs();
  t.setOptions({ steps, showProgress: true, showBullets: false, exitOnOverlayClick: true, nextLabel: 'Next', prevLabel: 'Back', doneLabel: 'Done', scrollToElement: true, disableInteraction: true });
  const finish = () => { try { localStorage.setItem(SEEN, '1'); } catch (e) { /* ignore */ } };
  t.oncomplete(finish); t.onexit(finish);
  t.start();
}

export function bindTour(route) {
  const b = document.getElementById('tour-btn');
  if (b) b.addEventListener('click', () => {
    if (location.hash && location.hash !== '#/' && location.hash !== '#') { location.hash = '#/'; setTimeout(startTour, 500); } else startTour();
  });
  let seen = false;
  try { seen = localStorage.getItem(SEEN) === '1'; } catch (e) { seen = true; }
  if (!seen && route === 'home') setTimeout(startTour, 900);
}
