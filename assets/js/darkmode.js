(function () {
    const STORAGE_KEY = 'theme';
    const html     = document.documentElement;
    const checkbox = document.getElementById('theme-toggle');
    const icon     = document.querySelector('.theme-slider-icon');

    function applyTheme(dark) {
        if (dark) {
            html.setAttribute('data-theme', 'dark');
            if (checkbox) checkbox.checked = true;
            if (icon) icon.textContent = '🌙';
            localStorage.setItem(STORAGE_KEY, 'dark');
        } else {
            html.removeAttribute('data-theme');
            if (checkbox) checkbox.checked = false;
            if (icon) icon.textContent = '☀️';
            localStorage.setItem(STORAGE_KEY, 'light');
        }
    }

    // Apply saved preference on load
    applyTheme(localStorage.getItem(STORAGE_KEY) === 'dark');

    if (checkbox) {
        checkbox.addEventListener('change', function () {
            applyTheme(this.checked);
        });
    }
})();