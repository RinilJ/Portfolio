// Basic interactions: mobile menu toggle, smooth scroll, shrink header, contact form stub, year
document.addEventListener('DOMContentLoaded', () => {
  // set year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // menu toggle (mobile)
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      // toggle display
      if (!expanded) {
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
        nav.style.gap = '10px';
      } else {
        nav.style.display = '';
        nav.style.flexDirection = '';
        nav.style.gap = '';
      }
    });
  }

  // smooth scroll for internal links (including nav)
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href.length > 1 && href.startsWith('#')) {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) {
          el.scrollIntoView({behavior:'smooth', block:'start'});
          // close mobile nav if open
          if (nav && nav.style.display === 'flex') {
            nav.style.display = '';
            if (menuToggle) menuToggle.setAttribute('aria-expanded','false');
          }
        }
      }
    });
  });

  // shrink header on scroll (subtle)
  const header = document.querySelector('.top-banner');
  if (header) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y > 60) header.style.transform = 'translateY(-2px) scale(0.995)';
      else header.style.transform = '';
    }, {passive:true});
  }
});

// contact form stub (client-side validation)
function submitForm(e){
  e.preventDefault();
  const form = e.target;
  const msg = document.getElementById('formMsg');
  // minimal validation
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  if (!name || !email || !message) {
    msg.textContent = 'Please fill all required fields.';
    msg.style.color = '#b02a37';
    return;
  }

  // Basic email format check
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    msg.textContent = 'Please provide a valid email.';
    msg.style.color = '#b02a37';
    return;
  }

  // simulate send — replace with fetch POST to your backend
  msg.textContent = 'Thank you — message sent (demo).';
  msg.style.color = 'green';
  form.reset();
}
