/* ================================================
   script.js — Axel Nathaniel Tanujaya Portfolio
   Features: Dark Mode, Hamburger Menu, Smooth Scroll, Form Validation
   ================================================ */

// ── 1. HAMBURGER MENU ──────────────────────────────────────────────────────
const toggle = document.querySelector('.nav__toggle');
const navLinks = document.querySelector('.nav__links');

if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    navLinks.classList.toggle('nav__links--open');
    // Animate hamburger → X
    toggle.classList.toggle('nav__toggle--open');
  });

  // Close nav when a link is clicked (mobile)
  document.querySelectorAll('.nav__links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('nav__links--open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.classList.remove('nav__toggle--open');
    });
  });

  // Close nav when clicking outside
  document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !toggle.contains(e.target)) {
      navLinks.classList.remove('nav__links--open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.classList.remove('nav__toggle--open');
    }
  });
}

// ── 2. STICKY HEADER SHADOW ───────────────────────────────────────────────
const header = document.querySelector('.site-header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('site-header--scrolled', window.scrollY > 40);
  });
}

// ── 3. DARK MODE TOGGLE ───────────────────────────────────────────────────
// Inject the toggle button into the nav
function injectDarkModeBtn() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  const btn = document.createElement('button');
  btn.classList.add('dark-mode-btn');
  btn.setAttribute('aria-label', 'Toggle dark mode');
  btn.innerHTML = `
    <svg class="icon-sun" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
    <svg class="icon-moon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  `;

  // Insert before the toggle button (or at end of nav)
  const navToggle = nav.querySelector('.nav__toggle');
  nav.insertBefore(btn, navToggle || null);

  btn.addEventListener('click', toggleDarkMode);
}

function applyDarkMode(isDark) {
  document.body.classList.toggle('dark-mode', isDark);
  const btn = document.querySelector('.dark-mode-btn');
  if (btn) {
    btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    btn.classList.toggle('dark-mode-btn--active', isDark);
  }
}

function toggleDarkMode() {
  const isDark = !document.body.classList.contains('dark-mode');
  applyDarkMode(isDark);
  // Save preference to LocalStorage
  localStorage.setItem('darkMode', isDark ? 'enabled' : 'disabled');
}

// Restore user preference on page load
function restoreDarkMode() {
  const saved = localStorage.getItem('darkMode');
  if (saved === 'enabled') {
    applyDarkMode(true);
  } else if (saved === 'disabled') {
    applyDarkMode(false);
  } else {
    // Default: respect OS preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyDarkMode(prefersDark);
  }
}

// ── 4. SMOOTH SCROLLING ───────────────────────────────────────────────────
// Enhance smooth scrolling for all internal anchor links
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const headerHeight = header ? header.offsetHeight : 0;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });
}

// ── 5. SCROLL REVEAL ──────────────────────────────────────────────────────
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.project-card, .about__grid, .contact__grid').forEach(el => {
    observer.observe(el);
  });
}

// ── 6. CONTACT FORM VALIDATION ────────────────────────────────────────────
function initFormValidation() {
  const form = document.querySelector('.contact__form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    // Clear previous errors
    form.querySelectorAll('.form-error').forEach(el => el.remove());
    form.querySelectorAll('.form-input, .form-textarea').forEach(el => {
      el.classList.remove('form-input--error');
    });

    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const message = form.querySelector('#message');

    if (name && name.value.trim().length < 2) {
      showError(name, 'Please enter your name (at least 2 characters).');
      valid = false;
    }

    if (email && !isValidEmail(email.value.trim())) {
      showError(email, 'Please enter a valid email address.');
      valid = false;
    }

    if (message && message.value.trim().length < 10) {
      showError(message, 'Message must be at least 10 characters.');
      valid = false;
    }

    if (valid) {
      showSuccess(form);
    }
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(input, msg) {
  input.classList.add('form-input--error');
  const err = document.createElement('span');
  err.classList.add('form-error');
  err.setAttribute('role', 'alert');
  err.textContent = msg;
  input.closest('.form-group').appendChild(err);
}

function showSuccess(form) {
  const btn = form.querySelector('button[type="submit"]');
  const originalText = btn.textContent;
  btn.textContent = '✓ Message Sent!';
  btn.style.background = '#2a7a4f';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.background = '';
    btn.disabled = false;
    form.reset();
  }, 3000);
}

// ── INIT ──────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  injectDarkModeBtn();
  restoreDarkMode();
  initSmoothScroll();
  initScrollReveal();
  initFormValidation();
});