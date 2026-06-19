// assignment-shared.js
const assignmentPages = [
  { file: '../index.html', label: 'Home' },
  { file: 'fullstack.html', label: 'Full Stack' },
  { file: 'html.html', label: 'HTML' },
  { file: 'css.html', label: 'CSS' },
  { file: 'bootstrap.html', label: 'Bootstrap' },
  { file: 'js.html', label: 'JavaScript' },
];

const toggle = document.getElementById('themeToggle');
const icon = document.getElementById('themeIcon');
const topBar = document.querySelector('.top-bar');

if (icon) icon.classList.add('theme-icon');
if (toggle && toggle.parentElement) toggle.parentElement.classList.add('theme-toggle-wrapper');

function buildAssignmentNav() {
  if (!topBar || topBar.querySelector('.assignment-nav')) return;

  const nav = document.createElement('nav');
  nav.className = 'assignment-nav';
  nav.setAttribute('aria-label', 'Assignment sections');

  const current = window.location.pathname.split('/').pop() || 'fullstack.html';

  assignmentPages.forEach((page) => {
    const link = document.createElement('a');
    link.href = page.file;
    link.textContent = page.label;

    if (page.file === current) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }

    nav.appendChild(link);
  });

  const themeGroup = toggle ? toggle.parentElement : null;
  topBar.insertBefore(nav, themeGroup || null);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);

  if (icon) icon.textContent = theme === 'light' ? 'Light' : 'Dark';

  if (toggle) {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    toggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    toggle.setAttribute('title', `Switch to ${nextTheme} theme`);
    toggle.setAttribute('aria-label', `Switch to ${nextTheme} theme`);
  }
}

const savedTheme = localStorage.getItem('theme') ||
  (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

buildAssignmentNav();
applyTheme(savedTheme);

if (toggle) {
  toggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    applyTheme(currentTheme === 'light' ? 'dark' : 'light');
  });
}
