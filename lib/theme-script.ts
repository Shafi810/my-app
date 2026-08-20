export const themeScript = `
  (function() {
    try {
      var key = 'theme-preference';
      var storedTheme = localStorage.getItem(key);
      var supportDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
      
      var theme = storedTheme || 'system';
      var resolvedTheme = theme === 'system' ? (supportDarkMode ? 'dark' : 'light') : theme;
      
      document.documentElement.classList.remove('light', 'dark');
      document.documentElement.classList.add(resolvedTheme);
    } catch (e) {}
  })();
`;