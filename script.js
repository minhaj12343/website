document.addEventListener('DOMContentLoaded', () => {

  // ===== THEME TOGGLE =====
  const html = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');

  const savedTheme = localStorage.getItem('theme') || 'dark';
  html.setAttribute('data-theme', savedTheme);
  updateIcon(savedTheme);

  toggleBtn?.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateIcon(next);
  });

  function updateIcon(theme) {
    if (!themeIcon) return;
    themeIcon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }

  // ===== SCROLL ANIMATIONS =====
  const animatedEls = document.querySelectorAll('.animate-up, .animate-left, .animate-right');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  animatedEls.forEach((el) => observer.observe(el));

  // ===== CONTACT FORM =====
  const form = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (typeof emailjs !== 'undefined') {
    emailjs.init('OQtoEk7FE7SOmWQ1f');
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;

    const templateParams = {
      from_name: document.getElementById('firstName').value + ' ' + document.getElementById('lastName').value,
      from_email: document.getElementById('email').value,
      phone: document.getElementById('phone').value || 'Not provided',
      service: document.getElementById('service').value || 'Not specified',
      message: document.getElementById('message').value
    };

    emailjs.send('service_jy1ma4l', 'template_h8c8l0n', templateParams)
      .then(() => {
        form.style.display = 'none';
        formSuccess.style.display = 'block';
      })
      .catch(() => {
        btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
        btn.disabled = false;
        alert('Something went wrong. Please try again.');
      });
  });

  // ===== ACTIVE NAV HIGHLIGHT =====
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

});
