// Marginal Notes — interactivity
document.addEventListener('DOMContentLoaded', () => {

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('is-open');
      navToggle.classList.toggle('is-open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    siteNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('is-open');
        navToggle.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Scroll progress "thread"
  const threadFill = document.getElementById('threadFill');
  function updateThread() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (threadFill) threadFill.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateThread, { passive: true });
  updateThread();

  // Reveal work cards / process items on scroll
  const revealTargets = document.querySelectorAll('.work-card, .process-list li, .service');
  if ('IntersectionObserver' in window) {
    revealTargets.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(14px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealTargets.forEach(el => observer.observe(el));
  }

  // Contact form validation
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  function setError(fieldName, message) {
    const errorEl = form.querySelector(`[data-error-for="${fieldName}"]`);
    const inputEl = form.querySelector(`#${fieldName}`);
    if (errorEl) errorEl.textContent = message;
    if (inputEl) inputEl.classList.toggle('invalid', Boolean(message));
  }

  function validate() {
    let valid = true;

    const name = form.name.value.trim();
    if (!name) {
      setError('name', 'Let us know who you are.');
      valid = false;
    } else {
      setError('name', '');
    }

    const email = form.email.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setError('email', 'An email address is needed to reply.');
      valid = false;
    } else if (!emailPattern.test(email)) {
      setError('email', 'That email address doesn\'t look right.');
      valid = false;
    } else {
      setError('email', '');
    }

    const details = form.details.value.trim();
    if (!details) {
      setError('details', 'Tell us a little about the book.');
      valid = false;
    } else {
      setError('details', '');
    }

    return valid;
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validate()) {
        status.textContent = 'A few things need a second look above.';
        return;
      }
      status.textContent = 'Sent — we read every note by hand and reply within two days.';
      form.reset();
    });

    ['name', 'email', 'details'].forEach(fieldName => {
      const field = form[fieldName];
      field.addEventListener('input', () => setError(fieldName, ''));
    });
  }
});
