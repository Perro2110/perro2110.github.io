// Night/light theme, shared with index.html through localStorage. Loaded in <head>
// so a light page never flashes dark.
let mode = 'night';
try { if (localStorage.getItem('theme') === 'light') mode = 'light'; } catch (e) { }
function applyTheme() {
  if (mode === 'light') document.documentElement.dataset.theme = 'light';
  else delete document.documentElement.dataset.theme;
  const btn = document.getElementById('themeToggle');
  if (btn) btn.textContent = 'theme: ' + mode;
}
applyTheme();
document.addEventListener('DOMContentLoaded', () => {
  applyTheme();
  document.getElementById('themeToggle').addEventListener('click', () => {
    mode = mode === 'light' ? 'night' : 'light';
    applyTheme();
    try { localStorage.setItem('theme', mode); } catch (e) { }
  });
});
