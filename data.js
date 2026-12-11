// ─── data.js — Sample data + localStorage management ───

const SAMPLE_DATA = {
  passengers: [
    { id: 'P001', name: 'Arjun Sharma', email: 'arjun.sharma@university.edu', role: 'student', universityId: 'STU2021001', department: 'Computer Science', phone: '9876543210', busId: 'B001', routeId: 'R001', status: 'active', joinDate: '2021-08-15' },
    { id: 'P002', name: 'Priya Nair', email: 'priya.nair@university.edu', role: 'student', universityId: 'STU2021045', department: 'Electronics', phone: '9876543211', busId: 'B002', routeId: 'R002', status: 'active', joinDate: '2021-08-15' },
    { id: 'P003', name: 'Rahul Menon', email: 'rahul.menon@university.edu', role: 'student', universityId: 'STU2020032', department: 'Mechanical', phone: '9876543212', busId: 'B001', routeId: 'R001', status: 'active', joinDate: '2020-08-12' },
    { id: 'P004', name: 'Sneha Krishnan', email: 'sneha.k@university.edu', role: 'student', universityId: 'STU2022078', department: 'Civil', phone: '9876543213', busId: 'B003', routeId: 'R003', status: 'active', joinDate: '2022-08-10' },
    { id: 'P005', name: 'Dr. Ramesh Pillai', email: 'r.pillai@university.edu', role: 'staff', universityId: 'FAC2015003', department: 'Computer Science', phone: '9876543214', busId: 'B002', routeId: 'R002', status: 'active', joinDate: '2015-06-01' },
    { id: 'P006', name: 'Kavya Reddy', email: 'kavya.r@university.edu', role: 'student', universityId: 'STU2023011', department: 'Information Technology', phone: '9876543215', busId: 'B001', routeId: 'R001', status: 'active', joinDate: '2023-08-14' },
    { id: 'P007', name: 'Prof. Anita George', email: 'a.george@university.edu', role: 'staff', universityId: 'FAC2018009', department: 'Mathematics', phone: '9876543216', busId: 'B003', routeId: 'R003', status: 'active', joinDate: '2018-07-20' },
    { id: 'P008', name: 'Vikram Suresh', email: 'vikram.s@university.edu', role: 'student', universityId: 'STU2022099', department: 'Physics', phone: '9876543217', busId: 'B004', routeId: 'R004', status: 'inactive', joinDate: '2022-08-10' },
    { id: 'P009', name: 'Meera Iyer', email: 'meera.i@university.edu', role: 'student', universityId: 'STU2021063', department: 'Chemistry', phone: '9876543218', busId: 'B002', routeId: 'R002', status: 'active', joinDate: '2021-08-15' },
    { id: 'P010', name: 'Arun Chandran', email: 'arun.c@university.edu', role: 'student', universityId: 'STU2020015', department: 'Computer Science', phone: '9876543219', busId: 'B004', routeId: 'R004', status: 'active', joinDate: '2020-08-12' },
  ],

  drivers: [
    { id: 'D001', name: 'Suresh Kumar', email: 'suresh.k@smartbus.in', licenseNumber: 'KL-01-2018-123456', phone: '9123456781', assignedBus: 'B001', experience: '12 years', status: 'active', joiningDate: '2019-03-10', rating: 4.8 },
    { id: 'D002', name: 'Rajan Pillai', email: 'rajan.p@smartbus.in', licenseNumber: 'KL-02-2015-789012', phone: '9123456782', assignedBus: 'B002', experience: '15 years', status: 'active', joiningDate: '2018-07-22', rating: 4.6 },
    { id: 'D003', name: 'Mohan Das', email: 'mohan.d@smartbus.in', licenseNumber: 'KL-03-2020-345678', phone: '9123456783', assignedBus: 'B003', experience: '8 years', status: 'active', joiningDate: '2021-01-05', rating: 4.7 },
    { id: 'D004', name: 'Biju Thomas', email: 'biju.t@smartbus.in', licenseNumber: 'KL-04-2017-901234', phone: '9123456784', assignedBus: 'B004', experience: '10 years', status: 'on-leave', joiningDate: '2020-06-15', rating: 4.5 },
    { id: 'D005', name: 'Santhosh Nair', email: 'santhosh.n@smartbus.in', licenseNumber: 'KL-05-2019-567890', phone: '9123456785', assignedBus: null, experience: '7 years', status: 'active', joiningDate: '2022-09-01', rating: 4.4 },
  ],

  admins: [
    { id: 'A001', name: 'Dr. Jayan Kumar', email: 'jayan@university.edu', phone: '9000000001', role: 'Super Admin', department: 'Transport Office', status: 'active', lastLogin: new Date().toISOString() },
    { id: 'A002', name: 'Ms. Lakshmi Menon', email: 'lakshmi.m@university.edu', phone: '9000000002', role: 'Admin', department: 'Transport Office', status: 'active', lastLogin: new Date(Date.now() - 86400000).toISOString() },
    { id: 'A003', name: 'Mr. Sreekanth R', email: 'sreekanth.r@university.edu', phone: '9000000003', role: 'Admin', department: 'Student Affairs', status: 'active', lastLogin: new Date(Date.now() - 172800000).toISOString() },
  ],

  buses: [
    { id: 'B001', busNumber: 'KL-15-AB-1234', model: 'Tata Starbus 54', capacity: 54, currentOccupancy: 42, status: 'active', driverId: 'D001', routeId: 'R001', fuelType: 'Diesel', lastService: '2024-12-10', mfgYear: 2020 },
    { id: 'B002', busNumber: 'KL-15-CD-5678', model: 'Ashok Leyland Lynx', capacity: 48, currentOccupancy: 35, status: 'active', driverId: 'D002', routeId: 'R002', fuelType: 'Diesel', lastService: '2025-01-05', mfgYear: 2021 },
    { id: 'B003', busNumber: 'KL-15-EF-9012', model: 'Tata Magic Iris', capacity: 40, currentOccupancy: 38, status: 'active', driverId: 'D003', routeId: 'R003', fuelType: 'CNG', lastService: '2024-11-20', mfgYear: 2022 },
    { id: 'B004', busNumber: 'KL-15-GH-3456', model: 'Mahindra Cruzio', capacity: 52, currentOccupancy: 0, status: 'maintenance', driverId: 'D004', routeId: 'R004', fuelType: 'Diesel', lastService: '2024-10-15', mfgYear: 2019 },
    { id: 'B005', busNumber: 'KL-15-IJ-7890', model: 'Eicher Skyline Pro', capacity: 47, currentOccupancy: 0, status: 'inactive', driverId: null, routeId: null, fuelType: 'CNG', lastService: '2025-02-01', mfgYear: 2023 },
  ],

  routes: [
    { id: 'R001', routeName: 'Route 1 - Thiruvananthapuram Central', busId: 'B001', stops: 'University Campus,Kesavadasapuram,Thampanoor,Palayam,Museum', timings: '07:30,07:45,08:00,08:15,08:30', distance: '14 km', frequency: 'Morning & Evening', status: 'active' },
    { id: 'R002', routeName: 'Route 2 - Technopark Express', busId: 'B002', stops: 'University Campus,Kazhakuttam,Technopark Phase 1,Technopark Phase 2,Infosys', timings: '07:45,08:00,08:20,08:30,08:45', distance: '18 km', frequency: 'Morning & Evening', status: 'active' },
    { id: 'R003', routeName: 'Route 3 - Kollam Highway', busId: 'B003', stops: 'University Campus,Attingal,Varkala,Paravur,Kollam', timings: '07:00,07:30,08:00,08:30,09:00', distance: '72 km', frequency: 'Morning Only', status: 'active' },
    { id: 'R004', routeName: 'Route 4 - Kottayam Link', busId: 'B004', stops: 'University Campus,Nedumangad,Ponkunnam,Pala,Kottayam', timings: '07:15,07:45,08:30,09:00,09:30', distance: '95 km', frequency: 'Morning Only', status: 'inactive' },
  ],

  tracking: generateTrackingData(), // static seed data only, no live writes
};

function generateTrackingData() {
  const data = [];
  const busCoords = {
    B001: { lat: 8.5241, lng: 76.9366 },
    B002: { lat: 8.5557, lng: 76.8811 },
    B003: { lat: 8.5003, lng: 76.9474 },
    B004: { lat: 8.4858, lng: 76.9492 },
  };
  const now = Date.now();
  Object.entries(busCoords).forEach(([busId, coord]) => {
    for (let i = 0; i < 10; i++) {
      data.push({
        id: `T${busId}${i}`,
        busId,
        latitude: (coord.lat + (Math.random() - 0.5) * 0.02).toFixed(6),
        longitude: (coord.lng + (Math.random() - 0.5) * 0.02).toFixed(6),
        speed: Math.floor(Math.random() * 50 + 20),
        timestamp: new Date(now - i * 5 * 60000).toISOString(),
        status: i === 0 ? 'current' : 'history',
      });
    }
  });
  return data;
}

// ─── Storage Manager ───
const Storage = {
  init() {
    if (!localStorage.getItem('smartbus_init')) {
      Object.entries(SAMPLE_DATA).forEach(([key, val]) => {
        localStorage.setItem(`smartbus_${key}`, JSON.stringify(val));
      });
      localStorage.setItem('smartbus_init', 'true');
      localStorage.setItem('smartbus_users', JSON.stringify([
        { id: 'U001', email: 'admin@university.edu', password: 'admin123', role: 'admin', profileId: 'A001', name: 'Dr. Jayan Kumar' },
        { id: 'U002', email: 'student@university.edu', password: 'student123', role: 'passenger', profileId: 'P001', name: 'Arjun Sharma' },
        { id: 'U003', email: 'driver@smartbus.in', password: 'driver123', role: 'driver', profileId: 'D001', name: 'Suresh Kumar' },
        { id: 'U004', email: 'jayan@university.edu', password: 'jayan123', role: 'admin', profileId: 'A001', name: 'Dr. Jayan Kumar' },
      ]));
    }
  },

  get(key) {
    try { return JSON.parse(localStorage.getItem(`smartbus_${key}`)) || []; }
    catch { return []; }
  },

  set(key, data) {
    localStorage.setItem(`smartbus_${key}`, JSON.stringify(data));
  },

  add(key, item) {
    const data = this.get(key);
    data.push(item);
    this.set(key, data);
    return item;
  },

  update(key, id, updates) {
    const data = this.get(key);
    const idx = data.findIndex(d => d.id === id);
    if (idx !== -1) { data[idx] = { ...data[idx], ...updates }; this.set(key, data); }
    return data[idx];
  },

  delete(key, id) {
    const data = this.get(key).filter(d => d.id !== id);
    this.set(key, data);
  },

  getUsers() {
    try { return JSON.parse(localStorage.getItem('smartbus_users')) || []; }
    catch { return []; }
  },

  getSession() {
    try { return JSON.parse(sessionStorage.getItem('smartbus_session')); }
    catch { return null; }
  },

  setSession(user) {
    sessionStorage.setItem('smartbus_session', JSON.stringify(user));
  },

  clearSession() {
    sessionStorage.removeItem('smartbus_session');
  },

  reset() {
    localStorage.removeItem('smartbus_init');
    this.init();
  }
};

// ─── Generate IDs ───
function genId(prefix) {
  return prefix + String(Date.now()).slice(-6) + Math.floor(Math.random() * 100);
}
