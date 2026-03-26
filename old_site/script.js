/* ============================================================
   AKSHARA HIGH SCHOOL – MAIN JAVASCRIPT
   ============================================================ */
'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     HERO PARTICLES
     ============================================================ */
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    const count = 18;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.classList.add('particle');
      const size = Math.random() * 6 + 3;
      p.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${Math.random() * 100}%;
        animation-duration: ${Math.random() * 14 + 10}s;
        animation-delay: ${Math.random() * 8}s;
        opacity: ${Math.random() * 0.5 + 0.2};
        background: rgba(${Math.random() > 0.5 ? '239,42,36' : '59,130,246'}, 0.35);
      `;
      particlesContainer.appendChild(p);
    }
  }


  /* ============================================================
     NAVBAR – Scroll + Hamburger
     ============================================================ */
  const navbar = document.getElementById('navbar');
  const topBar = document.getElementById('top-bar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  const navLinkItems = navLinks ? navLinks.querySelectorAll('.nav-link') : [];
  const hasDropdowns = navLinks ? navLinks.querySelectorAll('.has-dropdown') : [];

  // Scroll effect
  function onScroll() {
    const scrolled = window.scrollY > 60;
    if (navbar) navbar.classList.toggle('scrolled', scrolled);
    if (topBar && scrolled) {
      topBar.style.transform = 'translateY(-100%)';
      if (navbar) navbar.style.top = '0';
    } else if (topBar) {
      topBar.style.transform = 'translateY(0)';
      if (navbar) navbar.style.top = '';
    }

    // Back to top
    const btt = document.getElementById('back-to-top');
    if (btt) btt.classList.toggle('visible', window.scrollY > 400);

    // Active nav link
    updateActiveNav();
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // Hamburger
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen.toString());
    });
  }

  // Mobile dropdowns
  hasDropdowns.forEach(item => {
    const link = item.querySelector('.nav-link');
    if (link) {
      link.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          item.classList.toggle('open');
        }
      });
    }
  });

  // Close mobile menu on nav link click
  navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
      if (!link.closest('.has-dropdown') && navLinks && hamburger) {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Close mobile menu on outside click
  document.addEventListener('click', (e) => {
    if (navLinks && hamburger && !navLinks.contains(e.target) && !hamburger.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });


  /* ============================================================
     ACTIVE NAV LINK ON SCROLL
     ============================================================ */
  const sections = document.querySelectorAll('section[id], div[id]');
  function updateActiveNav() {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navLinkItems.forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${current}`);
    });
  }


  /* ============================================================
     SMOOTH SCROLL FOR ALL ANCHOR LINKS
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 110;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });


  /* ============================================================
     COUNTER ANIMATION
     ============================================================ */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current).toLocaleString();
    }, 16);
  }

  // Observe counters
  const counters = document.querySelectorAll('.stat-num, .hs-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));


  /* ============================================================
     SCROLL REVEAL ANIMATIONS
     ============================================================ */
  const revealEls = document.querySelectorAll('.reveal, .reveal-right');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));


  /* ============================================================
     TABS (Why Choose Us)
     ============================================================ */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.getElementById(`panel-${tab}`);
      if (panel) panel.classList.add('active');
    });
  });


  /* ============================================================
     COURSES FILTER
     ============================================================ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const courseCards = document.querySelectorAll('.course-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      courseCards.forEach(card => {
        const cat = card.dataset.category;
        if (filter === 'all' || cat === filter) {
          card.style.display = '';
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });


  /* ============================================================
     TESTIMONIALS SLIDER
     ============================================================ */
  const track = document.getElementById('testimonials-track');
  const dotsContainer = document.getElementById('slider-dots');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');

  if (track) {
    const cards = track.querySelectorAll('.testimonial-card');
    const perPage = window.innerWidth <= 768 ? 1 : 2;
    let currentPage = 0;
    const totalPages = Math.ceil(cards.length / perPage);

    // Create dots
    if (dotsContainer) {
      for (let i = 0; i < totalPages; i++) {
        const dot = document.createElement('button');
        dot.classList.add('slider-dot');
        if (i === 0) dot.classList.add('active');
        dot.setAttribute('aria-label', `Page ${i + 1}`);
        dot.addEventListener('click', () => goToPage(i));
        dotsContainer.appendChild(dot);
      }
    }

    function goToPage(page) {
      currentPage = (page + totalPages) % totalPages;
      const offset = currentPage * 100;
      // Show only current page cards
      cards.forEach((card, idx) => {
        const cardPage = Math.floor(idx / perPage);
        card.style.display = cardPage === currentPage ? '' : 'none';
        card.style.opacity = '0';
        card.style.transform = 'translateX(20px)';
        setTimeout(() => {
          card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateX(0)';
        }, 20);
      });
      // Update dots
      const dots = dotsContainer ? dotsContainer.querySelectorAll('.slider-dot') : [];
      dots.forEach((dot, i) => dot.classList.toggle('active', i === currentPage));
    }

    // Initialize
    goToPage(0);

    if (prevBtn) prevBtn.addEventListener('click', () => goToPage(currentPage - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToPage(currentPage + 1));

    // Auto-advance
    let autoSlide = setInterval(() => goToPage(currentPage + 1), 5000);
    track.addEventListener('mouseenter', () => clearInterval(autoSlide));
    track.addEventListener('mouseleave', () => {
      autoSlide = setInterval(() => goToPage(currentPage + 1), 5000);
    });
  }


  /* ============================================================
     CONTACT FORM
     ============================================================ */
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('submit-btn');
      if (submitBtn) {
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
      }
      // Simulate async
      setTimeout(() => {
        if (submitBtn) {
          submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
          submitBtn.disabled = false;
        }
        if (formSuccess) formSuccess.classList.add('show');
        contactForm.reset();
        setTimeout(() => { if (formSuccess) formSuccess.classList.remove('show'); }, 5000);
      }, 1800);
    });
  }


  /* ============================================================
     VIDEO MODAL
     ============================================================ */
  const playBtn = document.getElementById('play-btn');
  const videoModal = document.getElementById('video-modal');
  const modalClose = document.getElementById('modal-close');
  const ytPlayer = document.getElementById('yt-player');

  const youtubeUrl = 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1';

  if (playBtn && videoModal) {
    playBtn.addEventListener('click', () => {
      videoModal.classList.add('open');
      if (ytPlayer) ytPlayer.src = youtubeUrl;
      document.body.style.overflow = 'hidden';
    });
  }

  function closeModal() {
    if (videoModal) videoModal.classList.remove('open');
    if (ytPlayer) ytPlayer.src = '';
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (videoModal) {
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });


  /* ============================================================
     BACK TO TOP
     ============================================================ */
  const btt = document.getElementById('back-to-top');
  if (btt) {
    btt.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  /* ============================================================
     NEWSLETTER FORM
     ============================================================ */
  const newsletterBtn = document.getElementById('newsletter-btn');
  const newsletterEmail = document.getElementById('newsletter-email');
  if (newsletterBtn && newsletterEmail) {
    newsletterBtn.addEventListener('click', () => {
      if (newsletterEmail.value && newsletterEmail.value.includes('@')) {
        newsletterBtn.innerHTML = '<i class="fas fa-check"></i>';
        newsletterBtn.style.background = '#059669';
        newsletterEmail.value = '';
        setTimeout(() => {
          newsletterBtn.innerHTML = '<i class="fas fa-arrow-right"></i>';
          newsletterBtn.style.background = '';
        }, 3000);
      }
    });
  }


  /* ============================================================
     INIT
     ============================================================ */
  onScroll();
  updateActiveNav();

});
