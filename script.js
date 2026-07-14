const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('.menu');
let lastFocus = null;

function setMenu(open) {
  if (!menuButton || !menu) return;
  menuButton.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
  menu.setAttribute('aria-hidden', String(!open));
  document.body.classList.toggle('menu-open', open);
  if (open) {
    lastFocus = document.activeElement;
    menu.querySelector('a')?.focus();
  } else if (lastFocus) {
    lastFocus.focus();
  }
}

menuButton?.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu?.classList.contains('open')) setMenu(false);
  if (event.key === 'Tab' && menu?.classList.contains('open')) {
    const items = [...menu.querySelectorAll('a, button')];
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});

document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const open = trigger.getAttribute('aria-expanded') !== 'true';
    const panel = document.getElementById(trigger.getAttribute('aria-controls'));
    trigger.setAttribute('aria-expanded', String(open));
    panel?.classList.toggle('open', open);
    if (panel) panel.hidden = false;
  });
});

const video = document.querySelector('.hero-video');
const videoButton = document.querySelector('.video-toggle');
videoButton?.addEventListener('click', () => {
  if (!video) return;
  if (video.paused) { video.play(); videoButton.textContent = 'Пауза видео'; }
  else { video.pause(); videoButton.textContent = 'Включить видео'; }
});

const revealSelector = [
  '.hero .display', '.hero-side', '.about-intro', '.accordion', '.projects-head',
  '.project-card', '.all-projects', '.philosophy-copy', '.contact-inner',
  '.page-intro', '.catalog-card', '.case-title-row', '.case-facts', '.case-cover',
  '.case-block > *', '.next-case .container'
].join(',');

const revealNodes = [...document.querySelectorAll(revealSelector)];
revealNodes.forEach((node, index) => {
  node.setAttribute('data-reveal', '');
  node.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealNodes.forEach((node) => observer.observe(node));
} else {
  revealNodes.forEach((node) => node.classList.add('is-visible'));
}
