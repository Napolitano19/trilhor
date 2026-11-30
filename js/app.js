// 1. Registro do Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then((reg) => console.log('Service Worker registrado:', reg.scope))
      .catch((err) => console.error('Falha no Service Worker:', err));
  });
}

// 2. Monitoramento de Status Online / Offline
const statusBadge = document.getElementById('connection-status');

function updateConnectionStatus() {
  if (navigator.onLine) {
    statusBadge.textContent = 'Online';
    statusBadge.className = 'badge online';
  } else {
    statusBadge.textContent = 'Offline';
    statusBadge.className = 'badge offline';
  }
}

window.addEventListener('online', updateConnectionStatus);
window.addEventListener('offline', updateConnectionStatus);
updateConnectionStatus();

// 3. Navegação entre abas (Mapa / Mochila)
const navItems = document.querySelectorAll('.nav-item');
const views = document.querySelectorAll('.view');

navItems.forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-target');

    navItems.forEach((item) => item.classList.remove('active'));
    views.forEach((view) => view.classList.remove('active'));

    btn.classList.add('active');
    document.getElementById(targetId).classList.add('active');
  });
});