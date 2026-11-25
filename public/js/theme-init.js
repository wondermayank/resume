// Runs before first paint: apply the saved theme (light or dark), never the OS setting.
(function () {
  var t = 'light';
  try { var s = localStorage.getItem('theme'); if (s === 'dark' || s === 'light') t = s; } catch (e) { /* ignore */ }
  document.documentElement.setAttribute('data-theme', t);
})();
