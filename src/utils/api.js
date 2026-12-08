const TOKEN_KEY = 'janjikita_admin_token';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || '';
}

export function setToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function request(url, options = {}) {
  const token = getToken();
  const headers = { ...(options.headers || {}) };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  if (!(options.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  const res = await fetch(url, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request gagal (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  login: (username, password) =>
    request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
  logout: () => request('/api/auth/logout', { method: 'POST' }),
  me: () => request('/api/auth/me'),
  updateSettings: (payload) =>
    request('/api/auth/settings', {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  getOverview: () => request('/api/admin/overview'),
  getInvitations: () => request('/api/admin/invitations'),
  getInvitation: (id) => request(`/api/admin/invitations/${id}`),
  createInvitation: (payload) =>
    request('/api/admin/invitations', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateInvitation: (id, payload) =>
    request(`/api/admin/invitations/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  duplicateInvitation: (id) =>
    request(`/api/admin/invitations/${id}/duplicate`, { method: 'POST' }),
  deleteInvitation: (id) =>
    request(`/api/admin/invitations/${id}`, { method: 'DELETE' }),
  deleteRsvp: (rsvpId) =>
    request(`/api/admin/rsvps/${rsvpId}`, { method: 'DELETE' }),
  uploadFile: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return request('/api/upload', {
      method: 'POST',
      body: formData,
    });
  },
  getPublicInvitation: (slug, isPreview = false) =>
    request(`/api/public/invitations/${encodeURIComponent(slug)}${isPreview ? '?preview=1' : ''}`),
  submitRsvp: (slug, payload) =>
    request(`/api/public/invitations/${encodeURIComponent(slug)}/rsvp`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
