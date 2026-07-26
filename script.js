/* =========================================================
   PORTFOLIO SCRIPT
   1. Theme Toggle (Dark/Light Mode)
   2. Mobile Navigation
   3. Scroll Progress Bar + Sticky Nav + Active Link
   4. Hero Typing Effect
   5. Code Editor Typing Animation
   6. Scroll Reveal Animations
   7. Animated Counters
   8. Skill Bars & Circles Animation
   9. Project Filtering
   10. Testimonial Slider
   11. GitHub Contribution Graph
   12. Contact Form Validation
   13. Back to Top Button
   14. Button Ripple Effect
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ============ 1. THEME TOGGLE ============ */
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  const savedTheme = localStorageSafeGet('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorageSafeSet('theme', next);
  });

  // Safe localStorage helpers (works even if storage is blocked)
  function localStorageSafeGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function localStorageSafeSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* ignore */ }
  }

  /* ============ 2. MOBILE NAVIGATION ============ */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav__link');

  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('show-menu');
    const icon = navToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-xmark');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('show-menu');
      const icon = navToggle.querySelector('i');
      icon.classList.add('fa-bars');
      icon.classList.remove('fa-xmark');
    });
  });

  /* ============ 3. SCROLL PROGRESS + STICKY NAV + ACTIVE LINK ============ */
  const scrollProgress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('main section[id]');
  const backToTop = document.getElementById('backToTop'); // declared early: onScroll() below references it immediately

  function onScroll() {
    // Progress bar
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = progress + '%';

    // Sticky nav shadow
    navbar.classList.toggle('scrolled', scrollTop > 40);

    // Active section link
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 140;
      if (scrollTop >= sectionTop) currentSection = section.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active-link', link.dataset.section === currentSection);
    });

    // Back to top button
    backToTop.classList.toggle('show', scrollTop > 500);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ============ 4. HERO TYPING EFFECT ============ */
  const typedTextEl = document.getElementById('typedText');
  const roles = ['Front-End Developer', 'React Developer', 'JavaScript Engineer', 'UI Developer'];
  let roleIndex = 0, charIndex = 0, isDeleting = false;

  function typeLoop() {
    const currentRole = roles[roleIndex];
    if (!isDeleting) {
      charIndex++;
      typedTextEl.textContent = currentRole.slice(0, charIndex);
      if (charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1600);
        return;
      }
    } else {
      charIndex--;
      typedTextEl.textContent = currentRole.slice(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(typeLoop, isDeleting ? 45 : 85);
  }
  typeLoop();

  /* ============ 5. CODE EDITOR TYPING ANIMATION ============ */
  const editorCodeEl = document.getElementById('editorCode');
  const codeSnippet =
`const developer = {
  name: "Adelani Breakthrough",
  role: "Front-End Developer",
  stack: ["React", "Next.js", "JS"],
  passion: true,

  build() {
    return "clean, fast UI";
  }
};`;

  let codeCharIndex = 0;
  function typeCode() {
    if (codeCharIndex <= codeSnippet.length) {
      editorCodeEl.textContent = codeSnippet.slice(0, codeCharIndex);
      codeCharIndex += 2;
      setTimeout(typeCode, 22);
    }
  }
  typeCode();

  /* ============ 6. SCROLL REVEAL ANIMATIONS ============ */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ============ 7. ANIMATED COUNTERS ============ */
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => counterObserver.observe(el));

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1400;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target;
    }
    requestAnimationFrame(update);
  }

  /* ============ 8. SKILL BARS & CIRCLES ============ */
  const skillBars = document.querySelectorAll('.skill-bar__fill');
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.width + '%';
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  skillBars.forEach(bar => barObserver.observe(bar));

  const skillCircles = document.querySelectorAll('.skill-circle');
  const circleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const circle = entry.target;
        const fill = circle.querySelector('.skill-circle__fill');
        const percent = parseInt(circle.dataset.percent, 10);
        const circumference = 2 * Math.PI * 52;
        const offset = circumference - (percent / 100) * circumference;
        fill.style.strokeDashoffset = offset;
        circleObserver.unobserve(circle);
      }
    });
  }, { threshold: 0.4 });
  skillCircles.forEach(c => circleObserver.observe(c));

  /* ============ 9. PROJECT FILTERING ============ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        const tags = card.dataset.tags.split(' ');
        const match = filter === 'all' || tags.includes(filter);
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* ============ 10. TESTIMONIAL SLIDER ============ */
  const track = document.getElementById('testimonialTrack');
  const dotsContainer = document.getElementById('testimonialDots');
  const slides = track ? track.children : [];
  let currentSlide = 0;

  if (track && slides.length) {
    for (let i = 0; i < slides.length; i++) {
      const dot = document.createElement('button');
      dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }

    function goToSlide(index) {
      currentSlide = index;
      track.style.transform = `translateX(-${index * 100}%)`;
      [...dotsContainer.children].forEach((dot, i) => dot.classList.toggle('active', i === index));
    }

    setInterval(() => {
      currentSlide = (currentSlide + 1) % slides.length;
      goToSlide(currentSlide);
    }, 6000);
  }

  /* ============ 11. GITHUB CONTRIBUTION GRAPH (placeholder) ============ */
  const githubGraph = document.getElementById('githubGraph');
  if (githubGraph) {
    const totalCells = 26 * 7;
    for (let i = 0; i < totalCells; i++) {
      const cell = document.createElement('span');
      const intensity = Math.random();
      let opacity = 0.15;
      if (intensity > 0.85) opacity = 1;
      else if (intensity > 0.65) opacity = 0.7;
      else if (intensity > 0.4) opacity = 0.4;
      cell.style.background = `color-mix(in srgb, var(--accent) ${opacity * 100}%, var(--border))`;
      githubGraph.appendChild(cell);
    }
  }

  /* ============ 12. CONTACT FORM VALIDATION ============ */
  const contactForm = document.getElementById('contactForm');
  const contactSuccess = document.getElementById('contactSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      isValid = validateField('name', v => v.trim().length >= 2, 'Please enter your name.') && isValid;
      isValid = validateField('email', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Please enter a valid email address.') && isValid;
      isValid = validateField('subject', v => v.trim().length >= 3, 'Please enter a subject.') && isValid;
      isValid = validateField('message', v => v.trim().length >= 10, 'Message should be at least 10 characters.') && isValid;

      if (isValid) {
        contactSuccess.classList.add('show');
        contactForm.reset();
        setTimeout(() => contactSuccess.classList.remove('show'), 4500);
      }
    });

    function validateField(id, testFn, message) {
      const input = document.getElementById(id);
      const errorEl = document.getElementById(id + 'Error');
      const group = input.closest('.form-group');
      const valid = testFn(input.value);
      group.classList.toggle('error', !valid);
      errorEl.textContent = valid ? '' : message;
      return valid;
    }
  }

  /* ============ 13. BACK TO TOP ============ */
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ============ 14. BUTTON RIPPLE EFFECT ============ */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.classList.add('ripple');
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  /* Footer year */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});