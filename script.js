/* ================================================================
   K.M. MYNURDOZA — PORTFOLIO JAVASCRIPT
   Navbar, project slider, scroll reveal and footer year
================================================================ */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  // ==============================================================
  // 1. NAVBAR SCROLL STATE, SCROLL SPY & MOBILE MENU
  // ==============================================================
  (function initNavbar() {
    const navbar = document.getElementById('navbar');
    const toggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');
    const links = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    if (!navbar) return;

    function onScroll() {
      navbar.classList.toggle('scrolled', window.scrollY > 40);

      let currentSection = '';
      sections.forEach(section => {
        const top = section.offsetTop - 120;
        if (window.scrollY >= top && window.scrollY < top + section.offsetHeight) {
          currentSection = section.getAttribute('id');
        }
      });

      // On tall screens the last section never reaches the top of the viewport
      const atPageBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atPageBottom && sections.length) {
        currentSection = sections[sections.length - 1].getAttribute('id');
      }

      links.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (!toggle || !navLinks) return;

    function closeMenu() {
      navLinks.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    links.forEach(link => link.addEventListener('click', closeMenu));

    document.addEventListener('click', (event) => {
      if (!navbar.contains(event.target)) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  })();


  // ==============================================================
  // 2. FEATURED PROJECT IMAGE SLIDER
  // ==============================================================
  (function initProjectSlider() {
    const slider = document.getElementById('project-slider');
    if (!slider) return;

    const slides = slider.querySelectorAll('.slide');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    const dotsWrap = document.getElementById('slider-dots');
    const dots = dotsWrap ? dotsWrap.querySelectorAll('.dot') : [];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let currentIndex = 0;
    let autoplayTimer;

    function goToSlide(index) {
      slides[currentIndex].classList.remove('active');
      if (dots[currentIndex]) dots[currentIndex].classList.remove('active');

      currentIndex = (index + slides.length) % slides.length;

      slides[currentIndex].classList.add('active');
      if (dots[currentIndex]) dots[currentIndex].classList.add('active');
    }

    function stopAutoplay() {
      clearInterval(autoplayTimer);
    }

    function startAutoplay() {
      stopAutoplay();
      if (reducedMotion) return;
      autoplayTimer = setInterval(() => goToSlide(currentIndex + 1), 5000);
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        goToSlide(currentIndex + 1);
        startAutoplay();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goToSlide(currentIndex - 1);
        startAutoplay();
      });
    }

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        goToSlide(index);
        startAutoplay();
      });
    });

    slider.addEventListener('mouseenter', stopAutoplay);
    slider.addEventListener('mouseleave', startAutoplay);

    startAutoplay();
  })();


  // ==============================================================
  // 3. SCROLL REVEAL ANIMATIONS
  // ==============================================================
  (function initScrollReveal() {
    const targets = document.querySelectorAll(
      '.about-photo-wrap, .about-text, .timeline-item, .skill-card, .project-featured, .sub-project-card, .achieve-card, .eca-card, .eca-photo-item, .contact-card'
    );

    if (!('IntersectionObserver' in window)) return;

    targets.forEach(element => element.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px'
    });

    targets.forEach(element => observer.observe(element));
  })();


  // ==============================================================
  // 4. DYNAMIC FOOTER YEAR
  // ==============================================================
  (function setFooterYear() {
    const yearEl = document.getElementById('footer-year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  })();

});
