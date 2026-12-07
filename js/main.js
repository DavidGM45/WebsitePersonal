'use strict';
const root = document.documentElement;
const themeButton = document.querySelector('#theme');
const themeMeta = document.querySelector('meta[name="theme-color"]');
let savedTheme;
try { savedTheme = localStorage.getItem('dg-theme'); } catch (_) {}
function setTheme(theme) {
  root.dataset.theme = theme;
  if (themeButton) {
    themeButton.setAttribute('aria-label', theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
    themeButton.querySelector('span').textContent = theme === 'dark' ? '☼' : '☾';
  }
  if (themeMeta) themeMeta.content = theme === 'dark' ? '#10192e' : '#f3f5fa';
}
setTheme(savedTheme === 'light' ? 'light' : 'dark');
themeButton?.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try { localStorage.setItem('dg-theme', next); } catch (_) {}
});
const menuButton = document.querySelector('#menu');
const nav = document.querySelector('#navigation');
function setMenu(open) {
  if (!nav || !menuButton) return;
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}
if (nav && menuButton) {
  menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false); menuButton.focus();
    }
  });
  window.matchMedia('(min-width: 801px)').addEventListener('change', event => { if (event.matches) setMenu(false); });
}
const sections = [...document.querySelectorAll('.section[id]')];
const sectionLinks = [...document.querySelectorAll('nav a[href^="#"]')];
function updateSection() {
  if (!sections.length) return;
  const y = window.scrollY + 150;
  let current = sections.filter(section => section.getBoundingClientRect().top + window.scrollY <= y).at(-1)?.id;
  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections.at(-1).id;
  sectionLinks.forEach(link => {
    const active = link.getAttribute('href') === '#' + current;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
  });
}
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(() => { updateSection(); ticking = false; }); }
}, { passive: true });
window.addEventListener('resize', updateSection);
updateSection();
document.querySelectorAll('#year').forEach(el => { el.textContent = new Date().getFullYear(); });
