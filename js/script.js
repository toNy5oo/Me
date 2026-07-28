(function () {
  const PUBLIC_KEY = '5kw9qgz7s0v3j2W16';
  const SERVICE_ID = 'contact_service';
  const TEMPLATE_ID = 'contact_form';
  const SUCCESS_MSG = 'Message sent successfully! I\'ll get back to you soon.';
  const ERROR_MSG = 'Something went wrong. Please try again or reach out via social media.';

  emailjs.init(PUBLIC_KEY);

  const contactForm = document.getElementById('contactForm');
  const contactSuccess = document.getElementById('contactSuccess');
  const sendBtn = document.getElementById('sendBtn');
  const newMessageBtn = document.getElementById('newMessageBtn');

  function showLoading(loading) {
    sendBtn.disabled = loading;
    sendBtn.textContent = loading ? 'Sending...' : 'Send message';
  }

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      showLoading(true);
      this.contact_number.value = Math.random() * 100000 | 0;
      emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, this)
        .then(function () {
          contactForm.reset();
          contactForm.hidden = true;
          contactSuccess.hidden = false;
          contactSuccess.querySelector('p').textContent = SUCCESS_MSG;
        })
        .catch(function () {
          contactSuccess.hidden = false;
          contactSuccess.querySelector('p').textContent = ERROR_MSG;
        })
        .finally(function () {
          showLoading(false);
        });
    });
  }

  if (newMessageBtn) {
    newMessageBtn.addEventListener('click', function () {
      contactSuccess.hidden = true;
      contactForm.hidden = false;
    });
  }

  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      this.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  const themeToggle = document.getElementById('themeToggle');
  const stored = localStorage.getItem('theme');

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }

  if (stored) {
    setTheme(stored);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    setTheme('light');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const current = document.documentElement.getAttribute('data-theme');
      setTheme(current === 'light' ? 'dark' : 'light');
    });
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('.fade-in').forEach(function (el) {
    observer.observe(el);
  });
})();
