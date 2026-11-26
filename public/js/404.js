/* LOADER */
(function(){
  var loader=document.getElementById('loader');
  function hide(){ if(loader) loader.classList.add('hide'); }
  window.addEventListener('DOMContentLoaded',function(){ setTimeout(hide,200); });
  setTimeout(hide,1500);

  /* THEME: icon morph + circular reveal from the button */
  var themeBtn=document.getElementById('themeBtn');
  function syncIcons(){ var dark=document.documentElement.getAttribute('data-theme')==='dark'; themeBtn.setAttribute('aria-pressed',dark?'true':'false'); }
  syncIcons();
  themeBtn.addEventListener('click',function(){
    var de=document.documentElement,next=de.getAttribute('data-theme')==='dark'?'light':'dark';
    function apply(){ de.setAttribute('data-theme',next); try{ localStorage.setItem('theme',next); }catch(e){} var mt=document.getElementById('metaTheme'); if(mt) mt.setAttribute('content',next==='dark'?'#9A7AFB':'#573AFC'); syncIcons(); }
    var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!document.startViewTransition||reduce){ apply(); return; }
    var r=themeBtn.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
    var rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    de.classList.add('theme-swap');
    var t=document.startViewTransition(apply);
    t.ready.then(function(){ de.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+rad+'px at '+x+'px '+y+'px)']},{duration:650,easing:'cubic-bezier(.4,0,.2,1)',pseudoElement:'::view-transition-new(root)'}); });
    t.finished.then(function(){ de.classList.remove('theme-swap'); },function(){ de.classList.remove('theme-swap'); });
  });

  /* MOBILE MENU */
  var ham=document.getElementById('hamBtn');
  var menu=document.getElementById('mobileMenu');
  ham.addEventListener('click',function(){
    var open=menu.classList.toggle('open');
    ham.setAttribute('aria-expanded',open?'true':'false');
  });
  menu.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click',function(){
      menu.classList.remove('open');
      ham.setAttribute('aria-expanded','false');
    });
  });
  document.addEventListener('click',function(e){
    if(menu.classList.contains('open') && !menu.contains(e.target) && !ham.contains(e.target)){
      menu.classList.remove('open'); ham.setAttribute('aria-expanded','false');
    }
  });

  /* HEADER HIDE ON SCROLL */
  var nav=document.querySelector('.nav'),lastY=window.scrollY||0,tick=false;
  window.addEventListener('scroll',function(){
    if(tick) return; tick=true;
    requestAnimationFrame(function(){
      var y=Math.max(0,window.scrollY),d=y-lastY;
      if(Math.abs(d)>6){
        if(d>0 && y>80){ nav.classList.add('nav-hide'); menu.classList.remove('open'); ham.setAttribute('aria-expanded','false'); }
        else if(d<0){ nav.classList.remove('nav-hide'); }
        lastY=y;
      }
      if(y<=80) nav.classList.remove('nav-hide');
      tick=false;
    });
  },{passive:true});

  /* BROKEN URL + REPORT LINK */
  var box=document.getElementById('errorUrl');
  var report=document.getElementById('reportBtn');
  if(!/^https?:$/.test(location.protocol)) return;
  var path=location.pathname;
  if(path==='/' || /^\/404(\.html)?\/?$/.test(path)) return;
  var shown=location.host+path+location.search;
  if(box){
    box.textContent=shown.length>110 ? shown.slice(0,107)+'\u2026' : shown;
    box.hidden=false;
  }
  if(report){
    var msg='Broken link: '+location.origin+path+location.search;
    if(document.referrer) msg+='\nFound on: '+document.referrer;
    report.href='https://wondermayank.in/contact?subject='+encodeURIComponent('Broken link report')+'&message='+encodeURIComponent(msg);
  }
})();
