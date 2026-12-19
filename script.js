/* BIANKO STORE — تفاعلات بسيطة */
(function () {
  var header = document.getElementById('site-header');

  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }

  // العناصر الظاهرة أول ما الصفحة تفتح تظهر فورًا من غير أنيميشن
  items.forEach(function (el) {
    var r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.96) {
      el.style.transition = 'none';
      el.classList.add('is-in');
    }
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  requestAnimationFrame(function () {
    items.forEach(function (el) {
      if (el.classList.contains('is-in')) { el.style.transition = ''; }
      else { io.observe(el); }
    });
  });
})();
