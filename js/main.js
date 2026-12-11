// Hope Construction site script

// Mobile menu
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('primary-nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Project filter (projects page)
const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');

filters.forEach((button) => {
  button.addEventListener('click', () => {
    const group = button.dataset.filter;
    filters.forEach((b) => b.classList.remove('active'));
    button.classList.add('active');
    projects.forEach((project) => {
      const match = group === 'all' || project.dataset.category === group;
      project.classList.toggle('is-hidden', !match);
    });
  });
});

// Contact form: opens the visitor's email app, so the site needs no server.
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const service = String(data.get('service') || '').trim();
    const message = String(data.get('message') || '').trim();

    const subject = encodeURIComponent(`Website enquiry (${service || 'General enquiry'}): ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\n\n${message}`
    );

    window.location.href = `mailto:hello@hopeconstruction.ng?subject=${subject}&body=${body}`;
    if (status) status.textContent = 'Your email app is opening with the message ready to send.';
  });
}

// Footer year
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = new Date().getFullYear();
});
