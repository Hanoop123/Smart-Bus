// ─── tracking.js — Bus position simulation ───
// FIX: Removed all localStorage writes from the update loop.
// Writing to localStorage every 3s was causing Live Server to think
// files changed and triggering infinite page reloads.
// Positions are now kept purely in memory (busPositions object).

let trackingInterval = null;
const busPositions = {};

function initTracking() {
  const buses = Storage.get('buses').filter(b => b.status === 'active');
  const baseCoords = {
    B001: { lat: 8.5241, lng: 76.9366 },
    B002: { lat: 8.5557, lng: 76.8811 },
    B003: { lat: 8.5003, lng: 76.9474 },
    B004: { lat: 8.4858, lng: 76.9492 },
    B005: { lat: 8.5100, lng: 76.9600 },
  };
  buses.forEach(b => {
    const base = baseCoords[b.id] || { lat: 8.5241 + Math.random() * 0.1, lng: 76.9366 + Math.random() * 0.1 };
    busPositions[b.id] = {
      ...base,
      speed: Math.floor(Math.random() * 40 + 20),
      busNumber: b.busNumber,
      routeId: b.routeId,
      timestamp: new Date().toISOString(),
    };
  });
}

function updatePositions() {
  Object.keys(busPositions).forEach(busId => {
    const pos = busPositions[busId];
    pos.lat += (Math.random() - 0.5) * 0.003;
    pos.lng += (Math.random() - 0.5) * 0.003;
    pos.speed = Math.max(10, Math.min(80, pos.speed + (Math.random() - 0.5) * 10));
    pos.timestamp = new Date().toISOString();
    // FIX: No localStorage writes here — in-memory only.
    // Live Server watches for storage events and reloads on any change.
  });
}

function startTracking(callback) {
  if (Object.keys(busPositions).length === 0) initTracking();
  if (trackingInterval) clearInterval(trackingInterval);
  trackingInterval = setInterval(() => {
    updatePositions();
    if (callback) callback(busPositions);
  }, 3000);
  return busPositions;
}

function stopTracking() {
  if (trackingInterval) {
    clearInterval(trackingInterval);
    trackingInterval = null;
  }
}

// Returns a snapshot of current in-memory positions for CSV export
function getTrackingSnapshot() {
  return Object.entries(busPositions).map(([busId, pos]) => ({
    id: 'T' + busId + Date.now(),
    busId,
    latitude: pos.lat.toFixed(6),
    longitude: pos.lng.toFixed(6),
    speed: Math.floor(pos.speed),
    timestamp: pos.timestamp,
    status: 'current',
  }));
}

// ─── SVG Map renderer ───
function renderMapSVG(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%">
    <defs>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(26,26,255,0.06)" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="800" height="500" fill="#e8f0fe"/>
    <rect width="800" height="500" fill="url(#grid)"/>
    <line x1="0" y1="250" x2="800" y2="250" stroke="white" stroke-width="6" opacity="0.7"/>
    <line x1="400" y1="0" x2="400" y2="500" stroke="white" stroke-width="6" opacity="0.7"/>
    <line x1="0" y1="150" x2="800" y2="350" stroke="white" stroke-width="4" opacity="0.5"/>
    <line x1="100" y1="0" x2="700" y2="500" stroke="white" stroke-width="3" opacity="0.4"/>
    <line x1="0" y1="380" x2="800" y2="120" stroke="white" stroke-width="3" opacity="0.4"/>
    <rect x="50" y="60" width="120" height="80" rx="8" fill="rgba(26,26,255,0.07)"/>
    <rect x="600" y="320" width="140" height="100" rx="8" fill="rgba(26,26,255,0.07)"/>
    <rect x="310" y="180" width="80" height="60" rx="8" fill="rgba(0,229,160,0.1)"/>
    <rect x="200" y="350" width="100" height="70" rx="8" fill="rgba(26,26,255,0.07)"/>
    <text x="110" y="105" text-anchor="middle" font-size="11" fill="rgba(26,26,255,0.5)" font-weight="500">Campus</text>
    <text x="670" y="375" text-anchor="middle" font-size="11" fill="rgba(26,26,255,0.5)" font-weight="500">City Center</text>
    <text x="350" y="215" text-anchor="middle" font-size="11" fill="rgba(0,180,120,0.7)" font-weight="500">Tech Park</text>
    <g id="bus-B001">
      <circle cx="200" cy="180" r="12" fill="#1a1aff" opacity="0.2">
        <animate attributeName="r" values="12;20;12" dur="2s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.2;0;0.2" dur="2s" repeatCount="indefinite"/>
      </circle>
      <circle cx="200" cy="180" r="10" fill="#1a1aff" stroke="white" stroke-width="2.5"/>
      <text x="200" y="184" text-anchor="middle" font-size="9" fill="white" font-weight="bold">B1</text>
    </g>
    <g id="bus-B002">
      <circle cx="550" cy="220" r="12" fill="#1a1aff" opacity="0.2">
        <animate attributeName="r" values="12;20;12" dur="2.3s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.2;0;0.2" dur="2.3s" repeatCount="indefinite"/>
      </circle>
      <circle cx="550" cy="220" r="10" fill="#1a1aff" stroke="white" stroke-width="2.5"/>
      <text x="550" y="224" text-anchor="middle" font-size="9" fill="white" font-weight="bold">B2</text>
    </g>
    <g id="bus-B003">
      <circle cx="320" cy="390" r="12" fill="#00e5a0" opacity="0.2">
        <animate attributeName="r" values="12;20;12" dur="1.8s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.2;0;0.2" dur="1.8s" repeatCount="indefinite"/>
      </circle>
      <circle cx="320" cy="390" r="10" fill="#00e5a0" stroke="white" stroke-width="2.5"/>
      <text x="320" y="394" text-anchor="middle" font-size="9" fill="#004" font-weight="bold">B3</text>
    </g>
    <g id="bus-B004">
      <circle cx="680" cy="130" r="10" fill="#ff3b5c" stroke="white" stroke-width="2.5" opacity="0.5"/>
      <text x="680" y="134" text-anchor="middle" font-size="9" fill="white" font-weight="bold">B4</text>
    </g>
    <polygon points="110,55 116,75 105,75" fill="#1a1aff"/>
    <text x="110" y="50" text-anchor="middle" font-size="10" fill="#1a1aff" font-weight="bold">University</text>
    <rect x="10" y="460" width="200" height="32" rx="6" fill="white" opacity="0.8"/>
    <circle cx="26" cy="476" r="7" fill="#1a1aff"/>
    <text x="38" y="480" font-size="10" fill="#333">Active Bus</text>
    <circle cx="100" cy="476" r="7" fill="#00e5a0"/>
    <text x="112" y="480" font-size="10" fill="#333">On Route</text>
    <circle cx="165" cy="476" r="7" fill="#ff3b5c" opacity="0.5"/>
    <text x="177" y="480" font-size="10" fill="#333">Idle</text>
  </svg>`;

  // Animate bus dots — only updates SVG element attributes, no storage writes
  startTracking(positions => {
    const scale = { lat: [8.48, 8.58], lng: [76.86, 76.97] };
    Object.entries(positions).forEach(([busId, pos]) => {
      const x = ((pos.lng - scale.lng[0]) / (scale.lng[1] - scale.lng[0])) * 780 + 10;
      const y = (1 - (pos.lat - scale.lat[0]) / (scale.lat[1] - scale.lat[0])) * 480 + 10;
      const g = container.querySelector('#bus-' + busId);
      if (g) {
        g.querySelectorAll('circle').forEach(c => {
          c.setAttribute('cx', x);
          c.setAttribute('cy', y);
        });
        const text = g.querySelector('text');
        if (text) { text.setAttribute('x', x); text.setAttribute('y', y + 4); }
      }
    });
  });
}
