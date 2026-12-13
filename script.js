'use strict';

// All project summaries use native details, even without JavaScript.
const menu = document.querySelector('#menu');
const header = document.querySelector('header');
const navigation = document.querySelector('#navigation');

function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close ×' : 'Menu +';
}

toggleMenu(false);
menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true'));
header.querySelectorAll('a').forEach(link => link.addEventListener('click', () => toggleMenu(false)));
document.addEventListener('click', event => {
  if (!header.contains(event.target)) toggleMenu(false);
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});
document.documentElement.classList.add('enhanced');

const links = [...navigation.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));
let current;
function indicateSection() {
  const edge = header.offsetHeight + 50;
  const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
  const index = bottom ? links.length - 1 : sections.findLastIndex(section => section.getBoundingClientRect().top <= edge);
  if (current === links[index]) return;
  current?.removeAttribute('aria-current');
  current = links[index];
  current?.setAttribute('aria-current', 'location');
}
window.addEventListener('scroll', indicateSection, { passive: true });
window.addEventListener('resize', indicateSection);

function openLinkedProject() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.matches('details')) target.open = true;
}
window.addEventListener('hashchange', openLinkedProject);
openLinkedProject();

// Manual gallery: photos stay still until the reader changes them.
const slides = [...document.querySelectorAll('.gallery figure')];
const controls = document.querySelector('.gallery-buttons');
let selected = 0;
controls.hidden = false;
controls.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', () => {
    slides[selected].hidden = true;
    selected = (selected + Number(button.dataset.step) + slides.length) % slides.length;
    slides[selected].hidden = false;
  });
});

document.querySelector('#footer-year').textContent = new Date().getFullYear();
indicateSection();
