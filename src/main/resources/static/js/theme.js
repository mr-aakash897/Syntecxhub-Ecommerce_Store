/**
 * NovaStore Theme Engine
 * Optimized for Zero-Flash Theme Switching
 */

(function () {
    // 1. Determine the starting theme
    // Priority: Local Storage -> System Preference -> Default (Dark)
    const savedTheme = localStorage.getItem('nova-theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark-theme' : 'dark-theme');

    // 2. Apply theme to <html> immediately
    // Doing this outside DOMContentLoaded prevents the "white flash"
    document.documentElement.classList.add(initialTheme);

    // 3. Keep body in sync once it's available
    document.addEventListener('DOMContentLoaded', () => {
        document.body.classList.add(initialTheme);
        setupThemeToggle();
    });
})();

/**
 * Sets up the event listener for the toggle button
 */
function setupThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    
    // Safety check: not all pages (like Login) might have a toggle button
    if (!themeToggle) return;

    themeToggle.addEventListener('click', () => {
        const html = document.documentElement;
        const body = document.body;
        const isDark = html.classList.contains('dark-theme');

        if (isDark) {
            // Switch to Light Mode
            updateThemeClasses(html, body, 'dark-theme', 'light-theme');
            localStorage.setItem('nova-theme', 'light-theme');
        } else {
            // Switch to Dark Mode
            updateThemeClasses(html, body, 'light-theme', 'dark-theme');
            localStorage.setItem('nova-theme', 'dark-theme');
        }
    });
}

/**
 * Helper to swap classes on multiple elements
 */
function updateThemeClasses(el1, el2, oldClass, newClass) {
    el1.classList.remove(oldClass);
    el1.classList.add(newClass);
    el2.classList.remove(oldClass);
    el2.classList.add(newClass);
}