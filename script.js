// Lightweight reveal and molecular parallax. No external libraries or paid services.
const revealTargets = document.querySelectorAll('.section-head,.profile-grid,.section-title-row,.job,.subject,.education-grid,.impact-grid,.contact-center');
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
}), { threshold: 0.08 });
revealTargets.forEach(el => { el.classList.add('reveal'); observer.observe(el); });
const art = document.querySelector('.hero-art');
if (art && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.addEventListener('pointermove', e => {
    const x = (e.clientX / window.innerWidth - .5) * 9;
    const y = (e.clientY / window.innerHeight - .5) * 9;
    art.style.transform = `translate(${x}px, ${y}px)`;
  }, { passive: true });
}
