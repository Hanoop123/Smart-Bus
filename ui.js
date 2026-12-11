// ─── ui.js ───

// ─── Toast ───
function showToast(msg, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  const icons = { success: '✓', error: '✕', info: 'ℹ' };
  t.innerHTML = `<span>${icons[type] || 'ℹ'}</span><span>${msg}</span>`;
  container.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateX(40px)'; t.style.transition = '0.3s'; setTimeout(() => t.remove(), 300); }, 3500);
}

// ─── Modal ───
function openModal(contentHtml, title = '') {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'modal-overlay';
  overlay.innerHTML = `<div class="modal">
    <div class="modal-header">
      <h3>${title}</h3>
      <button class="btn btn-secondary btn-sm" onclick="closeModal()">✕ Close</button>
    </div>
    <div class="modal-body">${contentHtml}</div>
  </div>`;
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.body.appendChild(overlay);
}

function closeModal() {
  const m = document.getElementById('modal-overlay');
  if (m) m.remove();
}

// ─── Badge renderer ───
function statusBadge(status) {
  const map = {
    active: 'badge-active', inactive: 'badge-inactive', maintenance: 'badge-yellow',
    'on-leave': 'badge-yellow', pending: 'badge-pending', current: 'badge-active', history: 'badge-gray',
  };
  return `<span class="badge ${map[status] || 'badge-gray'}">${status}</span>`;
}

// ─── Build sidebar ───
function buildSidebar(role, active) {
  const menus = {
    admin: [
      { href: 'admin.html', icon: '⊞', label: 'Dashboard', key: 'dashboard' },
      { href: 'passenger.html', icon: '👥', label: 'Passengers', key: 'passengers' },
      { href: 'driver.html', icon: '🚗', label: 'Drivers', key: 'drivers' },
      { href: 'buses.html', icon: '🚌', label: 'Buses', key: 'buses' },
      { href: 'routes.html', icon: '🗺', label: 'Routes', key: 'routes' },
      { href: 'map.html', icon: '📍', label: 'Live Tracking', key: 'tracking' },
      { href: 'manage-routes.html', icon: '⚙', label: 'Manage Routes', key: 'manage-routes' },
      { href: 'add-bus.html', icon: '➕', label: 'Add Bus', key: 'add-bus' },
      { href: 'export.html', icon: '📤', label: 'Export DB', key: 'export' },
      { href: 'profile.html', icon: '👤', label: 'Profile', key: 'profile' },
    ],
    driver: [
      { href: 'driver-dashboard.html', icon: '⊞', label: 'Dashboard', key: 'dashboard' },
      { href: 'map.html', icon: '📍', label: 'Live Map', key: 'tracking' },
      { href: 'routes.html', icon: '🗺', label: 'My Route', key: 'routes' },
      { href: 'profile.html', icon: '👤', label: 'Profile', key: 'profile' },
    ],
    passenger: [
      { href: 'passenger-dashboard.html', icon: '⊞', label: 'Dashboard', key: 'dashboard' },
      { href: 'map.html', icon: '📍', label: 'Track Bus', key: 'tracking' },
      { href: 'routes.html', icon: '🗺', label: 'Routes', key: 'routes' },
      { href: 'profile.html', icon: '👤', label: 'Profile', key: 'profile' },
    ],
  };
  const session = Storage.getSession();
  const navItems = (menus[role] || menus.passenger).map(item =>
    `<a href="${item.href}" class="${active === item.key ? 'active' : ''}">
      <span class="nav-icon">${item.icon}</span> ${item.label}
    </a>`
  ).join('');

  const initials = session ? session.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2) : 'U';
  const roleLabel = session ? session.role : 'user';

  return `<aside class="sidebar">
    <div class="sidebar-logo">
      <div class="bus-icon">🚌</div>
      <span>SmartBus</span>
    </div>
    <div class="sidebar-section">
      <div class="sidebar-label">Navigation</div>
      <nav class="sidebar-nav">${navItems}</nav>
    </div>
    <div class="sidebar-bottom">
      <div class="sidebar-user" onclick="Auth.logout()">
        <div class="user-avatar">${initials}</div>
        <div class="user-info">
          <div class="user-name">${session ? session.name : 'User'}</div>
          <div class="user-role">${roleLabel} · Logout</div>
        </div>
      </div>
    </div>
  </aside>`;
}

// ─── Topbar ───
function buildTopbar(title, subtitle = '') {
  return `<div class="topbar">
    <div class="topbar-left">
      <h1>${title}</h1>
      ${subtitle ? `<p>${subtitle}</p>` : ''}
    </div>
    <div class="topbar-right">
      <div class="topbar-search">
        <span>🔍</span>
        <input type="text" placeholder="Search anything...">
      </div>
      <button class="notif-btn">🔔<span class="notif-dot"></span></button>
    </div>
  </div>`;
}

// ─── Table builder ───
function buildTable(headers, rows, emptyMsg = 'No data found.') {
  if (rows.length === 0) {
    return `<div class="empty-state"><div class="empty-icon">📭</div><h4>${emptyMsg}</h4></div>`;
  }
  const ths = headers.map(h => `<th>${h.label || h}</th>`).join('');
  const trs = rows.map(r => `<tr>${r}</tr>`).join('');
  return `<div class="table-wrap"><table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
}

// ─── Format date ───
function fmtDate(iso) {
  if (!iso) return '—';
  try { return new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }); }
  catch { return iso; }
}

// ─── Occupancy bar ───
function occupancyBar(current, max) {
  const pct = Math.min(100, Math.round((current / max) * 100));
  const color = pct > 90 ? '#ff3b5c' : pct > 70 ? '#ffb800' : '#00e5a0';
  return `<div style="display:flex;align-items:center;gap:8px">
    <div class="progress-bar" style="flex:1"><div class="progress-fill" style="width:${pct}%;background:${color}"></div></div>
    <span style="font-size:12px;color:var(--text-muted)">${current}/${max}</span>
  </div>`;
}
