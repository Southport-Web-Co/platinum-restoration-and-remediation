// Mobile nav
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => {
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  })
);

// Header shadow on scroll
const header = document.querySelector('.header');
window.addEventListener('scroll', () => header.classList.toggle('is-scrolled', window.scrollY > 10), { passive: true });

// Residential / Commercial tabs
const tabs = document.querySelectorAll('.tabs__btn');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', active);
      t.tabIndex = active ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !active;
    });
  });
  tab.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const list = [...tabs];
    const next = list[(list.indexOf(tab) + (e.key === 'ArrowRight' ? 1 : -1) + list.length) % list.length];
    next.focus();
    next.click();
  });
});

// ZIP help bar: carry ZIP into the contact form
window.jumpToContact = (e) => {
  e.preventDefault();
  const zip = document.getElementById('zip').value;
  const target = document.getElementById('contactZip');
  if (zip) target.value = zip;
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => document.querySelector('.form input[name="name"]').focus({ preventScroll: true }), 500);
  return false;
};

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
