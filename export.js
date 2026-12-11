// ─── export.js — CSV/Excel export system ───

const SAVE_PATH = 'C:\\Users\\jayan\\OneDrive\\Desktop\\DATABASE FOR SEPM';

// ─── Core CSV conversion ───
function convertToCSV(data) {
  if (!data || data.length === 0) return '';
  const headers = Object.keys(data[0]);
  const rows = data.map(row =>
    headers.map(h => {
      let val = row[h] === null || row[h] === undefined ? '' : row[h];
      val = String(val).replace(/"/g, '""');
      if (val.includes(',') || val.includes('\n') || val.includes('"')) val = `"${val}"`;
      return val;
    }).join(',')
  );
  return [headers.join(','), ...rows].join('\n');
}

// ─── Download trigger ───
function downloadCSV(filename, data) {
  const csv = convertToCSV(data);
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  showSaveInstruction(filename);
  showToast(`✅ ${filename} downloaded!`, 'success');
}

// ─── Download as Excel-compatible (XLSX-like via HTML table) ───
function downloadExcel(filename, data) {
  if (!data || data.length === 0) { showToast('No data to export', 'error'); return; }
  const headers = Object.keys(data[0]);
  let html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head><meta charset="UTF-8"><style>table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:6px 12px;font-size:12px}th{background:#1a1aff;color:white;font-weight:bold}</style></head>
<body><table><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr>`;
  data.forEach(row => {
    html += '<tr>' + headers.map(h => `<td>${row[h] ?? ''}</td>`).join('') + '</tr>';
  });
  html += '</table></body></html>';
  const blob = new Blob([html], { type: 'application/vnd.ms-excel;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.replace('.csv', '.xls');
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  showToast(`✅ ${filename.replace('.csv', '.xls')} downloaded!`, 'success');
}

// ─── Individual exporters ───
function exportPassengers() {
  const data = Storage.get('passengers').map(p => ({
    id: p.id,
    name: p.name,
    email: p.email,
    role: p.role,
    universityId: p.universityId,
    department: p.department,
    phone: p.phone,
    busId: p.busId,
    routeId: p.routeId,
    status: p.status,
    joinDate: p.joinDate,
  }));
  downloadCSV('passengers.csv', data);
}

function exportDrivers() {
  const data = Storage.get('drivers').map(d => ({
    id: d.id,
    name: d.name,
    email: d.email,
    licenseNumber: d.licenseNumber,
    phone: d.phone,
    assignedBus: d.assignedBus || 'Unassigned',
    experience: d.experience,
    status: d.status,
    joiningDate: d.joiningDate,
    rating: d.rating,
  }));
  downloadCSV('drivers.csv', data);
}

function exportAdmins() {
  const data = Storage.get('admins').map(a => ({
    id: a.id,
    name: a.name,
    email: a.email,
    phone: a.phone,
    role: a.role,
    department: a.department,
    status: a.status,
    lastLogin: a.lastLogin,
  }));
  downloadCSV('admins.csv', data);
}

function exportBuses() {
  const data = Storage.get('buses').map(b => ({
    id: b.id,
    busNumber: b.busNumber,
    model: b.model,
    capacity: b.capacity,
    currentOccupancy: b.currentOccupancy,
    status: b.status,
    driverId: b.driverId || 'Unassigned',
    routeId: b.routeId || 'Unassigned',
    fuelType: b.fuelType,
    lastService: b.lastService,
    mfgYear: b.mfgYear,
  }));
  downloadCSV('buses.csv', data);
}

function exportRoutes() {
  const data = Storage.get('routes').map(r => ({
    id: r.id,
    routeName: r.routeName,
    busId: r.busId,
    stops: r.stops,
    timings: r.timings,
    distance: r.distance,
    frequency: r.frequency,
    status: r.status,
  }));
  downloadCSV('routes.csv', data);
}

function exportTracking() {
  const data = Storage.get('tracking').map(t => ({
    id: t.id,
    busId: t.busId,
    latitude: t.latitude,
    longitude: t.longitude,
    speed: t.speed,
    timestamp: t.timestamp,
    status: t.status,
  }));
  downloadCSV('tracking.csv', data);
}

// ─── Export ALL ───
function exportAllData() {
  showToast('⏳ Preparing all files...', 'info');
  const delay = 600;
  setTimeout(() => exportPassengers(), delay * 0);
  setTimeout(() => exportDrivers(), delay * 1);
  setTimeout(() => exportAdmins(), delay * 2);
  setTimeout(() => exportBuses(), delay * 3);
  setTimeout(() => exportRoutes(), delay * 4);
  setTimeout(() => exportTracking(), delay * 5);
  setTimeout(() => {
    showToast('✅ All 6 files exported! Move them to the target folder.', 'success');
  }, delay * 6);
}

// ─── Show path instruction ───
function showSaveInstruction(filename) {
  const existing = document.getElementById('save-instruction');
  if (existing) existing.remove();

  const div = document.createElement('div');
  div.id = 'save-instruction';
  div.style.cssText = `position:fixed;top:24px;left:50%;transform:translateX(-50%);background:#0a0a1a;color:#fff;padding:16px 24px;border-radius:12px;font-size:13px;z-index:9999;max-width:480px;width:90%;box-shadow:0 12px 48px rgba(0,0,0,0.4);border-top:3px solid #1a1aff`;
  div.innerHTML = `
    <strong style="display:block;margin-bottom:6px;font-size:14px">📁 File Downloaded: ${filename}</strong>
    <span style="color:rgba(255,255,255,0.6)">Please move this file to:</span><br>
    <code style="background:rgba(255,255,255,0.1);padding:4px 10px;border-radius:4px;display:inline-block;margin-top:6px;font-size:12px;word-break:break-all">${SAVE_PATH}</code>
    <button onclick="this.parentElement.remove()" style="position:absolute;top:10px;right:12px;background:none;border:none;color:rgba(255,255,255,0.5);cursor:pointer;font-size:18px">×</button>
  `;
  document.body.appendChild(div);
  setTimeout(() => { if (div.parentNode) div.remove(); }, 8000);
}
