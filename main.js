// Navbar scrollspy (offset matches the 72px fixed navbar), mobile toggle, abstract toggles.
(function () {
  var NAV = 72;
  var items = Array.prototype.slice.call(document.querySelectorAll('.navbar-nav .nav-item'));
  var links = items.map(function (li) { return li.querySelector('a'); });
  var collapse = document.getElementById('responsive-navbar-nav');
  var toggler = document.querySelector('.navbar-toggler');

  toggler.addEventListener('click', function () {
    var open = collapse.classList.toggle('show');
    toggler.setAttribute('aria-expanded', String(open));
  });

  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      var y = a.getAttribute('href') === '#about' ? 0 : target.getBoundingClientRect().top + window.pageYOffset - NAV;
      window.scrollTo({ top: y, behavior: 'smooth' });
      collapse.classList.remove('show');
      toggler.setAttribute('aria-expanded', 'false');
    });
  });

  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function spy() {
    var y = window.pageYOffset + NAV + 1, cur = 0;
    sections.forEach(function (s, i) { if (s.getBoundingClientRect().top + window.pageYOffset <= y) cur = i; });
    if (window.innerHeight + window.pageYOffset >= document.body.scrollHeight - 2) cur = sections.length - 1;
    items.forEach(function (li, i) { li.classList.toggle('active', i === cur); });
  }
  window.addEventListener('scroll', spy, { passive: true });
  spy();

  document.querySelectorAll('.abs-btn').forEach(function (btn) {
    function toggle() { var p = btn.closest('li').querySelector('.abstract'); p.hidden = !p.hidden; }
    btn.addEventListener('click', toggle);
    btn.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  });
})();
