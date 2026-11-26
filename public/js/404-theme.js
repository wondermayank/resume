/* Theme is only ever 'light' (blue) or 'dark' (purple). It comes from the saved choice, never from the system setting. */
(function(){var t='light';try{var s=localStorage.getItem('theme');if(s==='dark'||s==='light')t=s;}catch(e){}
document.documentElement.setAttribute('data-theme',t);
var m=document.getElementById('metaTheme');if(m)m.setAttribute('content',t==='dark'?'#9A7AFB':'#573AFC');})();
