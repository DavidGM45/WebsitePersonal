'use strict';
// Images use native HTML src; JavaScript only manages optional placeholders.
document.querySelectorAll('img.optional-image').forEach(img => {
  const parent = img.parentElement;
  const loaded = () => {
    img.classList.remove('failed');
    parent.classList.add('has-image');
  };
  const failed = () => {
    img.classList.add('failed');
    parent.classList.remove('has-image');
  };
  img.addEventListener('load', loaded);
  img.addEventListener('error', failed);
  // The browser may finish loading before this deferred script runs.
  if (img.complete) {
    if (img.naturalWidth > 0) loaded();
    else failed();
  }
});

const root=document.documentElement, themeButton=document.querySelector('#theme'), themeMeta=document.querySelector('meta[name="theme-color"]');
let saved;try{saved=localStorage.getItem('dg-theme')}catch(_){}
function setTheme(theme){root.dataset.theme=theme;if(themeMeta)themeMeta.content=theme==='dark'?'#111b2b':'#f3f5fa';if(themeButton){themeButton.setAttribute('aria-label',theme==='dark'?'Cambiar a tema claro':'Cambiar a tema oscuro');themeButton.querySelector('span').textContent=theme==='dark'?'☼':'☾'}}
setTheme(saved==='light'?'light':'dark');themeButton?.addEventListener('click',()=>{const theme=root.dataset.theme==='dark'?'light':'dark';setTheme(theme);try{localStorage.setItem('dg-theme',theme)}catch(_){}});
const menu=document.querySelector('#menu'),nav=document.querySelector('#navigation');
function setMenu(open){if(!menu||!nav)return;nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú')}
menu?.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav?.classList.contains('open')){setMenu(false);menu?.focus()}});window.matchMedia('(min-width:701px)').addEventListener('change',e=>{if(e.matches)setMenu(false)});
const sections=[...document.querySelectorAll('.section[id]')], sectionLinks=[...document.querySelectorAll('#navigation a[href^="#"]')];
function highlight(){if(!sections.length)return;let current=sections.filter(s=>s.getBoundingClientRect().top<=150).at(-1)?.id;if(window.scrollY>0&&window.scrollY+window.innerHeight>=root.scrollHeight-5)current=sections.at(-1)?.id;sectionLinks.forEach(a=>{const active=a.hash==='#'+current;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
let ticking=false;window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(()=>{highlight();ticking=false})}},{passive:true});window.addEventListener('resize',highlight);highlight();
document.querySelectorAll('[data-tabs]').forEach(group=>{const list=group.querySelector('.tab-list'),tabs=[...list.querySelectorAll('[data-tab]')],panels=tabs.map(t=>document.getElementById(t.dataset.tab));if(panels.some(p=>!p))return;list.setAttribute('role','tablist');list.setAttribute('aria-orientation','horizontal');tabs.forEach((t,i)=>{t.id='tab-'+t.dataset.tab;t.setAttribute('role','tab');t.setAttribute('aria-controls',panels[i].id);panels[i].setAttribute('role','tabpanel');panels[i].setAttribute('aria-labelledby',t.id);panels[i].tabIndex=0;t.addEventListener('click',()=>activate(i));t.addEventListener('keydown',e=>{let next=i;if(['ArrowRight','ArrowDown'].includes(e.key))next=(i+1)%tabs.length;else if(['ArrowLeft','ArrowUp'].includes(e.key))next=(i-1+tabs.length)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();activate(next);tabs[next].focus()})});function activate(index){tabs.forEach((t,i)=>{t.setAttribute('aria-selected',String(i===index));t.tabIndex=i===index?0:-1;panels[i].hidden=i!==index})}group.classList.add('enhanced');list.hidden=false;activate(0)});
const carousel=document.querySelector('[data-carousel]');
if(carousel){const slides=[...carousel.querySelectorAll('.slide')],controls=carousel.querySelector('.carousel-controls'),dots=carousel.querySelector('.carousel-dots'),status=carousel.querySelector('[data-slide-status]');let index=0;const buttons=slides.map((slide,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Ver '+slide.querySelector('h3').textContent);b.addEventListener('click',()=>show(i));dots.append(b);return b});function show(i){index=(i+slides.length)%slides.length;slides.forEach((s,j)=>s.hidden=j!==index);buttons.forEach((b,j)=>{if(j===index)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});status.textContent='Proyecto '+(index+1)+' de '+slides.length+': '+slides[index].querySelector('h3').textContent}carousel.querySelector('.previous').addEventListener('click',()=>show(index-1));carousel.querySelector('.next').addEventListener('click',()=>show(index+1));controls.hidden=false;function fromHash(){const i=slides.findIndex(s=>'#'+s.id===location.hash);if(i>=0)show(i);return i}if(fromHash()<0)show(0);window.addEventListener('hashchange',fromHash);document.querySelectorAll('.project-jump').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();show(Number(a.dataset.slide));carousel.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'})}))}

document.querySelectorAll('#year').forEach(el=>el.textContent=new Date().getFullYear());

// Scroll reveal: directional motion without hiding content before JS runs.
const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !motionQuery.matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      if (!motionQuery.matches) entry.target.classList.add('reveal-directional');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -12px 0px' });
  const groups = [
    ['.section-head', 'left', 0],
    ['.about-copy', 'left', 40],
    ['.stack-block', 'right', 100],
    ['.experience-layout .tab-list', 'left', 30],
    ['.experience-layout .tab-panels', 'right', 70],
    ['.work-card', 'alternate', 45],
    ['.upcoming', 'left', 35],
    ['.lab-card', 'alternate', 40],
    ['.creator-layout .video-card', 'left', 35],
    ['.creator-copy', 'right', 85],
    ['.life-grid .media', 'alternate', 40],
    ['.contact', 'left', 0]
  ];
  groups.forEach(([selector, direction, step]) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      if (el.getBoundingClientRect().top < window.innerHeight - 12) return;
      const side = direction === 'alternate' ? (i % 2 ? 'right' : 'left') : direction;
      el.dataset.revealDirection = side;
      el.style.setProperty('--reveal-delay', Math.min(i * step, 130) + 'ms');
      observer.observe(el);
    });
  });
  motionQuery.addEventListener('change', event => {
    if (event.matches) observer.disconnect();
  });
}
const progress = document.querySelector('.reading-progress span');
if (progress) {
  let progressPending = false;
  const updateProgress = () => {
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = distance > 0 ? Math.max(0, Math.min(1, window.scrollY / distance)) : 0;
    progress.style.transform = 'scaleX(' + ratio + ')';
    progressPending = false;
  };
  const queueProgress = () => {
    if (!progressPending) { progressPending = true; requestAnimationFrame(updateProgress); }
  };
  window.addEventListener('scroll', queueProgress, { passive: true });
  window.addEventListener('resize', queueProgress);
  document.addEventListener('toggle', queueProgress, true);
  updateProgress();
}
