// Inline anti-flash is in default.html <head>
(function () {
  const STORAGE_KEY = 'theme';
  const toggle = document.getElementById('theme-toggle');
  const icon   = document.getElementById('theme-icon');
  const html   = document.documentElement;

  // Set correct icon on load based on saved preference
  if (localStorage.getItem(STORAGE_KEY) === 'dark') {
    if (icon) icon.textContent = '☀️';
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      const isDark = html.getAttribute('data-theme') === 'dark';
      if (isDark) {
        html.removeAttribute('data-theme');
        icon.textContent = '🌙';
        localStorage.setItem(STORAGE_KEY, 'light');
      } else {
        html.setAttribute('data-theme', 'dark');
        icon.textContent = '☀️';
        localStorage.setItem(STORAGE_KEY, 'dark');
      }
    });
  }
})();