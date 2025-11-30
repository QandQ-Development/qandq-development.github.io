// Fade-in effect after page load
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

// Dark Mode Toggle
function toggleTheme() {
  const html = document.documentElement;
  const themeToggleBtn = document.querySelector('.theme-toggle-btn');
  const currentTheme = html.getAttribute('data-bs-theme');
  
  const isDark = currentTheme === 'dark';
  const newTheme = isDark ? 'light' : 'dark';
  
  // Apply new theme
  html.setAttribute('data-bs-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  
  // Update icon
  themeToggleBtn.textContent = isDark ? '\u{1F319}' : '\u2600\uFE0F';
}

// Restore theme from localStorage on page load
(function restoreSavedTheme() {
  const savedTheme = localStorage.getItem('theme');
  const themeToggleBtn = document.querySelector('.theme-toggle-btn');
  
  if (savedTheme === 'dark' || savedTheme === 'light') {
    document.documentElement.setAttribute('data-bs-theme', savedTheme);
    themeToggleBtn.textContent = savedTheme === 'dark' ? '\u2600\uFE0F' : '\u{1F319}';
  }
})();