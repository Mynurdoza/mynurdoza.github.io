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
        const current = link.hash === `#${currentSection}`;
        if (current === link.classList.contains('active')) return;
        link.classList.toggle('active', current);
        if (current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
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

    navbar.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

    document.addEventListener('click', (event) => {
      if (!navbar.contains(event.target)) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navLinks.classList.contains('open')) {
        closeMenu();
        toggle.focus();
      }
    });
  })();


  // ==============================================================
  // 2. FEATURED PROJECT IMAGE SLIDER
  // ==============================================================
  (function initProjectSlider() {
    const slider = document.getElementById('project-slider');
    if (!slider) return;

    const slides = slider.querySelectorAll('.slide');
    const dots = document.querySelectorAll('#slider-dots .dot');
    const play = document.getElementById('slider-play');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let playing = !motion.matches;
    let visible = false;
    let current = 0;
    let timer;

    function show(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.classList.toggle('active', current === i);
        slide.setAttribute('aria-hidden', String(current !== i));
        dots[i].classList.toggle('active', current === i);
        dots[i].setAttribute('aria-current', String(current === i));
      });
    }

    function updatePlayback() {
      clearInterval(timer);
      if (playing && visible && !document.hidden) {
        timer = setInterval(() => show(current + 1), 6000);
      }
      slider.setAttribute('aria-live', playing ? 'off' : 'polite');
      play.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
      play.firstElementChild.className = playing ? 'fa-solid fa-pause' : 'fa-solid fa-play';
    }

    function select(index) {
      playing = false;
      updatePlayback();
      show(index);
    }

    play.addEventListener('click', () => {
      playing = !playing;
      updatePlayback();
    });
    document.getElementById('slider-next').addEventListener('click', () => select(current + 1));
    document.getElementById('slider-prev').addEventListener('click', () => select(current - 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => select(i)));
    document.addEventListener('visibilitychange', updatePlayback);
    motion.addEventListener('change', () => {
      playing = !motion.matches;
      updatePlayback();
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        updatePlayback();
      }).observe(slider);
    } else {
      visible = true;
    }
    updatePlayback();
  })();


  // ==============================================================
  // 3. SCROLL REVEAL ANIMATIONS
  // ==============================================================
  (function initScrollReveal() {
    const targets = document.querySelectorAll(
      '.about-photo-wrap, .about-text, .timeline-item, .skill-card, .project-featured, .sub-project-card, .achieve-card, .eca-card, .eca-photo-item, .contact-card'
    );

    if (!('IntersectionObserver' in window) || window.matchMedia('(max-width: 640px), (prefers-reduced-motion: reduce)').matches) return;

    targets.forEach(element => element.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0,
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
