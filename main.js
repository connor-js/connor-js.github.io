// Navbar: smooth scroll, highlight the section in view, mobile menu.
(function () {
  const links = Array.from(document.querySelectorAll('.nav-link'));
  const menu = document.getElementById('nav-links');
  const toggle = document.querySelector('.nav-toggle');

  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('[data-scroll]').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));

  const sections = links.map(l => document.querySelector(l.getAttribute('href')));
  function onScroll() {
    const y = window.scrollY + 120;
    let current = 0;
    sections.forEach((s, i) => { if (s && s.offsetTop <= y) current = i; });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = sections.length - 1;
    links.forEach((l, i) => l.classList.toggle('active', i === current));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // [abstract] / [details] toggles
  document.querySelectorAll('.abs-btn').forEach(btn => btn.addEventListener('click', () => {
    const abs = btn.closest('li').querySelector('.abstract');
    abs.hidden = !abs.hidden;
    btn.setAttribute('aria-expanded', String(!abs.hidden));
  }));
})();
