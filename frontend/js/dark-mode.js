(function() {
    const STORAGE_KEY = 'westsidescu-theme';
  
    // Apply saved theme on load
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  
    // Expose toggle function globally
    window.toggleDarkMode = function() {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem(STORAGE_KEY, 'light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem(STORAGE_KEY, 'dark');
      }
    };
  
    // Expose current state if needed
    window.isDarkMode = function() {
      return document.documentElement.getAttribute('data-theme') === 'dark';
    };
  })();