/* ============================================================
   Jefferson County Plumbers — script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Mobile Menu ---------- */
  const hamburger = document.querySelector('.hamburger');
  const mainNav   = document.querySelector('.main-nav');

  if (hamburger && mainNav) {
    hamburger.addEventListener('click', function () {
      mainNav.classList.toggle('open');
      const expanded = mainNav.classList.contains('open');
      hamburger.setAttribute('aria-expanded', expanded);
    });
  }

  /* Mobile dropdown toggles */
  const dropdownParents = document.querySelectorAll('.has-dropdown');
  dropdownParents.forEach(function (item) {
    const link = item.querySelector('.nav-link');
    if (link) {
      link.addEventListener('click', function (e) {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          item.classList.toggle('open');
        }
      });
    }
  });

  /* Close nav when a non-parent link is clicked (mobile) */
  const navLinks = document.querySelectorAll('.main-nav a:not(.has-dropdown > .nav-link)');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (mainNav) mainNav.classList.remove('open');
    });
  });

  /* ---------- FAQ Accordion ---------- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    const btn = item.querySelector('.faq-question');
    if (btn) {
      btn.addEventListener('click', function () {
        const isOpen = item.classList.contains('open');
        /* Close all */
        faqItems.forEach(function (i) { i.classList.remove('open'); });
        /* Toggle clicked */
        if (!isOpen) item.classList.add('open');
      });
    }
  });

  /* ---------- Contact Form (placeholder handler) ---------- */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = contactForm.querySelector('.form-submit');
      if (btn) {
        btn.textContent = 'Message Sent — We\'ll Be in Touch!';
        btn.style.background = '#16a34a';
        btn.disabled = true;
      }
    });
  }

  /* ---------- Highlight active nav link ---------- */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const allNavLinks = document.querySelectorAll('.nav-link');
  allNavLinks.forEach(function (link) {
    const href = link.getAttribute('href');
    if (href && href === currentPath) {
      link.classList.add('active');
    }
  });

});
