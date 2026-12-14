(() => {
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const dots = Array.from(document.querySelectorAll('.carousel-dot'));
  const prev = document.getElementById('prevSlide');
  const next = document.getElementById('nextSlide');
  const carousel = document.getElementById('heroCarousel');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  let active = 0;
  let timer;

  function showSlide(index) {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const current = i === active;
      slide.classList.toggle('is-active', current);
      slide.setAttribute('aria-hidden', String(!current));
    });
    dots.forEach((dot, i) => {
      const current = i === active;
      dot.classList.toggle('is-active', current);
      dot.setAttribute('aria-selected', String(current));
    });
  }
  function stopAuto() { window.clearInterval(timer); }
  function startAuto() { stopAuto(); timer = window.setInterval(() => showSlide(active + 1), 6500); }
  prev?.addEventListener('click', () => { showSlide(active - 1); startAuto(); });
  next?.addEventListener('click', () => { showSlide(active + 1); startAuto(); });
  dots.forEach(dot => dot.addEventListener('click', () => { showSlide(Number(dot.dataset.slideTo)); startAuto(); }));
  carousel?.addEventListener('mouseenter', stopAuto);
  carousel?.addEventListener('mouseleave', startAuto);
  carousel?.addEventListener('focusin', stopAuto);
  carousel?.addEventListener('focusout', startAuto);
  startAuto();

  menuToggle?.addEventListener('click', () => {
    const open = mainNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  mainNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }));
  document.getElementById('year').textContent = new Date().getFullYear();
})();
