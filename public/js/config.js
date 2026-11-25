// Where the Wonder Resume API server lives.
// - Local dev / Render-hosted page: same origin as the page ('').
// - Hosted page (e.g. resume.wondermayank.in): the Render server below.
// If you rename the Render service or add a custom domain, update REMOTE_API here
// AND the connect-src in index.html's CSP meta tag AND server/middleware/security.js.
export const REMOTE_API = 'https://hireready-api-64sk.onrender.com';

const sameOrigin = ['localhost', '127.0.0.1'].includes(location.hostname) || location.hostname.endsWith('.onrender.com');
export const API_BASE = sameOrigin ? '' : REMOTE_API;
