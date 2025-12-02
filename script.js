// script.js — polished interactivity and mailto handling
document.addEventListener('DOMContentLoaded', () => {
  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const header = document.querySelector('.site-header');
  if (mobileBtn && header) {
    mobileBtn.addEventListener('click', () => {
      const open = header.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Smooth scroll for same-page links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href && href.length > 1 && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (header && header.classList.contains('open')) header.classList.remove('open');
      }
    });
  });

  // Contact form: mailto fallback with validation
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  const resetBtn = document.getElementById('form-reset');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cf-name').value.trim();
      const email = document.getElementById('cf-email').value.trim();
      const message = document.getElementById('cf-message').value.trim();

      if (!name || !email || !message) {
        status.textContent = 'Please fill all fields.';
        return;
      }

      const recipient = 'satyanarayanaalla88@gmail.com';
      const subject = encodeURIComponent(`Message from portfolio: ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
      const mailto = `mailto:${recipient}?subject=${subject}&body=${body}`;

      // open user's email client
      window.location.href = mailto;
      status.textContent = 'Opening your email client...';
      setTimeout(() => { status.textContent = ''; }, 3500);
    });
  }

  if (resetBtn && form) {
    resetBtn.addEventListener('click', () => { form.reset(); if (status) status.textContent = ''; });
  }

  // Project preview placeholders
  document.querySelectorAll('.project-card .btn.small').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = btn.getAttribute('data-project') || 'project';
      alert('Preview placeholder for: ' + id + '\nReplace with real project pages or modal details.');
    });
  });
});
