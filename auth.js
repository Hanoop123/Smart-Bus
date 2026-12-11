// ─── auth.js ───

const Auth = {
  login(email, password, role) {
    const users = Storage.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return { success: false, error: 'Invalid email or password.' };
    if (role && user.role !== role) return { success: false, error: `This account is not a ${role} account.` };
    Storage.setSession(user);
    return { success: true, user };
  },

  register(data) {
    const users = Storage.getUsers();
    if (users.find(u => u.email === data.email)) return { success: false, error: 'Email already registered.' };
    const id = genId('U');
    const profileId = genId(data.role === 'admin' ? 'A' : data.role === 'driver' ? 'D' : 'P');
    const newUser = { id, email: data.email, password: data.password, role: data.role, profileId, name: data.name };
    users.push(newUser);
    localStorage.setItem('smartbus_users', JSON.stringify(users));

    if (data.role === 'passenger') {
      Storage.add('passengers', {
        id: profileId, name: data.name, email: data.email, role: data.passengerRole || 'student',
        universityId: data.universityId || '', department: data.department || '', phone: data.phone || '',
        busId: null, routeId: null, status: 'active', joinDate: new Date().toISOString().split('T')[0],
      });
    } else if (data.role === 'driver') {
      Storage.add('drivers', {
        id: profileId, name: data.name, email: data.email, licenseNumber: data.licenseNumber || '',
        phone: data.phone || '', assignedBus: null, experience: '', status: 'active',
        joiningDate: new Date().toISOString().split('T')[0], rating: 0,
      });
    } else if (data.role === 'admin') {
      Storage.add('admins', {
        id: profileId, name: data.name, email: data.email, phone: data.phone || '',
        role: 'Admin', department: '', status: 'active', lastLogin: new Date().toISOString(),
      });
    }
    return { success: true, user: newUser };
  },

  logout() {
    Storage.clearSession();
    window.location.href = 'index.html';
  },

  getSession() {
    return Storage.getSession();
  },

  // FIX: requireAuth no longer does an immediate redirect.
  // It returns null if unauthorized; the calling page decides what to do.
  // This prevents redirect loops when Live Server reloads the page mid-redirect.
  requireAuth(allowedRoles) {
    const session = this.getSession();
    if (!session) {
      // Use replace so back-button doesn't loop
      window.location.replace('index.html');
      return null;
    }
    if (allowedRoles && !allowedRoles.includes(session.role)) {
      this.redirectByRole(session.role);
      return null;
    }
    return session;
  },

  redirectByRole(role) {
    const map = { admin: 'admin.html', driver: 'driver-dashboard.html', passenger: 'passenger-dashboard.html' };
    const target = map[role] || 'index.html';
    // Only redirect if we're not already on the right page
    if (!window.location.pathname.endsWith(target)) {
      window.location.replace(target);
    }
  }
};
