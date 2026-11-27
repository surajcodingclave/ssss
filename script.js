/* ==========================================================================
   Shivam Yadav - Data Analyst Portfolio JavaScript
   Interactive Typewriter, Stats Counter, Filters, Clipboard & Navigation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Typewriter Effect
  initTypewriter();

  // 2. Sticky Navbar & Mobile Toggle
  initNavigation();

  // 3. Stats Counter Animation on Scroll
  initStatsCounter();

  // 4. Project Category Filtering
  initProjectFilters();

  // 5. Contact Form Simulation & Toast Notifications
  initContactForm();

  // 6. Resume Button Interaction
  initResumeModal();

  // 7. Scroll To Top Button
  initScrollTop();
});

/* --------------------------------------------------------------------------
   1. Typewriter Effect
   -------------------------------------------------------------------------- */
function initTypewriter() {
  const typedTextEl = document.getElementById('typedText');
  if (!typedTextEl) return;

  const roles = [
    'Data Analyst at CodingClave',
    'BCA Student & Lifelong Learner',
    'SQL & Relational Database Specialist',
    'Power BI & Interactive Dashboard Developer',
    'Python (Pandas, NumPy, EDA) Enthusiast',
    'Business Insights & Metrics Storyteller'
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 90;

  function type() {
    const currentRole = roles[roleIdx];

    if (isDeleting) {
      typedTextEl.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 45;
    } else {
      typedTextEl.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 90;
    }

    if (!isDeleting && charIdx === currentRole.length) {
      // Pause at full word
      typingSpeed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      typingSpeed = 400;
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* --------------------------------------------------------------------------
   2. Sticky Navbar, Scroll Spy & Mobile Menu
   -------------------------------------------------------------------------- */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Scroll event for sticky navbar & active section highlight
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll spy
    const scrollPos = window.scrollY + 120;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  // Mobile drawer toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        if (navMenu.classList.contains('open')) {
          icon.className = 'fa-solid fa-xmark';
        } else {
          icon.className = 'fa-solid fa-bars';
        }
      }
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      });
    });
  }
}

/* --------------------------------------------------------------------------
   3. Animated Stats Counter
   -------------------------------------------------------------------------- */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  let hasAnimated = false;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true;
        statNumbers.forEach(num => {
          const target = +num.getAttribute('data-target');
          let count = 0;
          const speed = target > 50 ? 25 : 80;
          const increment = Math.ceil(target / (1200 / speed));

          const updateCount = () => {
            count += increment;
            if (count < target) {
              num.innerText = count;
              setTimeout(updateCount, speed);
            } else {
              num.innerText = target;
            }
          };
          updateCount();
        });
      }
    });
  }, { threshold: 0.4 });

  const statsStrip = document.querySelector('.stats-strip');
  if (statsStrip) observer.observe(statsStrip);
}

/* --------------------------------------------------------------------------
   4. Project Filter Buttons
   -------------------------------------------------------------------------- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category');
        if (filterVal === 'all' || (categories && categories.includes(filterVal))) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 20);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   5. Copy to Clipboard & Toast Helper
   -------------------------------------------------------------------------- */
function copyToClipboard(text, customMessage = 'Copied to clipboard!') {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(`<i class="fa-solid fa-circle-check"></i> ${customMessage}`);
    }).catch(() => {
      fallbackCopy(text, customMessage);
    });
  } else {
    fallbackCopy(text, customMessage);
  }
}

function fallbackCopy(text, customMessage) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-9999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
    showToast(`<i class="fa-solid fa-circle-check"></i> ${customMessage}`);
  } catch (err) {
    showToast(`<i class="fa-solid fa-triangle-exclamation"></i> Press Ctrl+C to copy: ${text}`);
  }
  document.body.removeChild(textArea);
}

function showToast(messageHtml, duration = 3000) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.innerHTML = messageHtml;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
}

/* --------------------------------------------------------------------------
   6. Contact Form Submission
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('formName').value.trim();
    const email = document.getElementById('formEmail').value.trim();
    const subject = document.getElementById('formSubject').value;
    const message = document.getElementById('formMessage').value.trim();
    const submitBtn = document.getElementById('submitBtn');

    if (!name || !email || !message) {
      showToast('<i class="fa-solid fa-triangle-exclamation"></i> Please fill in all required fields.');
      return;
    }

    // Button loading state
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending message...';
    submitBtn.disabled = true;

    // Simulate sending network request
    setTimeout(() => {
      submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
      showToast(`<i class="fa-solid fa-paper-plane"></i> Thank you ${name}! Your message has been received.`);
      form.reset();

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 2500);
    }, 1000);
  });
}

/* --------------------------------------------------------------------------
   7. Resume Button Action
   -------------------------------------------------------------------------- */
function initResumeModal() {
  const resumeBtn = document.getElementById('resumeBtn');
  if (!resumeBtn) return;

  resumeBtn.addEventListener('click', () => {
    showToast('<i class="fa-solid fa-file-pdf"></i> Shivam Yadav\'s resume placeholder ready! Contact via email for the official PDF.');
  });
}

/* --------------------------------------------------------------------------
   8. Scroll To Top Button
   -------------------------------------------------------------------------- */
function initScrollTop() {
  const scrollBtn = document.getElementById('scrollTopBtn');
  if (!scrollBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollBtn.classList.add('visible');
    } else {
      scrollBtn.classList.remove('visible');
    }
  });

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
