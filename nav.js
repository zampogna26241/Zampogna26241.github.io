function clearMissingSectionLink() {
  const url = new URL(window.location.href);
  if (!url.hash) return;

  let section = url.hash.slice(1);
  try {
    section = decodeURIComponent(section);
  } catch {
    // An invalid escape cannot point to a section on this page.
  }
  if (section.toLowerCase() === 'top' || document.getElementById(section)) return;

  url.hash = '';
  window.history.replaceState(window.history.state, '', url);
}

clearMissingSectionLink();
window.addEventListener('hashchange', clearMissingSectionLink);
window.addEventListener('pageshow', clearMissingSectionLink);

const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#nav');
function closeMenu(){toggle.setAttribute('aria-expanded','false');nav.classList.remove('open')}
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.querySelector('.masthead-apply')?.addEventListener('click',closeMenu);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();toggle.focus()}});
