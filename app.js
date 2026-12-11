// ─── app.js — Global app initializer ───
// Included on every page. Bootstraps Storage and checks auth.

document.addEventListener('DOMContentLoaded', () => {
  Storage.init();
});

// ─── Global keyboard shortcuts ───
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ─── Auto-update topbar clock ───
function updateClock() {
  const el = document.getElementById('topbar-clock');
  if (el) {
    el.textContent = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  }
}
setInterval(updateClock, 1000);
updateClock();
