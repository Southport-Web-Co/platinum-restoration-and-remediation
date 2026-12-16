// Mobile nav
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', open);
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

// Services dropdown (click / keyboard; hover handled in CSS on desktop)
document.querySelectorAll('.nav__parent').forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.setAttribute('aria-expanded', btn.getAttribute('aria-expanded') !== 'true');
  });
});
document.addEventListener('click', (e) => {
  document.querySelectorAll('.nav__parent[aria-expanded="true"]').forEach((btn) => {
    if (!btn.parentElement.contains(e.target)) btn.setAttribute('aria-expanded', 'false');
  });
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  document.querySelectorAll('.nav__parent[aria-expanded="true"]').forEach((btn) => {
    btn.setAttribute('aria-expanded', 'false');
    btn.focus();
  });
});

// Close the mobile menu after following an in-page link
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

// ZIP help bar: carry the ZIP into the contact form on the same page
document.querySelectorAll('.js-zip-form').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const zip = form.querySelector('input').value;
    const target = document.querySelector('.js-contact-zip');
    if (zip && target) target.value = zip;
    const contact = document.getElementById('contact');
    contact.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => contact.querySelector('input[name="name"]').focus({ preventScroll: true }), 500);
  });
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
