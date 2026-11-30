(() => {
  const root = document.documentElement;
  const button = document.getElementById('theme-toggle');
  if (!button) return;
  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    button.setAttribute('title', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#181518' : '#fcfbf9';
  };
  try { applyTheme(localStorage.getItem('lingzhi-theme') === 'dark' ? 'dark' : 'light'); }
  catch { applyTheme('light'); }
  button.hidden = false;
  button.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    try { localStorage.setItem('lingzhi-theme', theme); } catch { /* Preference is optional. */ }
  });
})();
