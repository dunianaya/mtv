import axios from 'axios';

const apiBaseURL =
  typeof window !== 'undefined' && window.location.pathname.startsWith('/mtv')
    ? '/mtv/api'
    : '/api';

const api = axios.create({
  baseURL: apiBaseURL,
  timeout: 15000,
});

// Interceptor untuk menyematkan auth token admin jika ada di localStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('mtv_admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Public Channels API
export const fetchChannels = async (params = {}) => {
  const response = await api.get('/channels', { params });
  return response.data;
};

export const fetchCategories = async () => {
  const response = await api.get('/channels/categories');
  return response.data;
};

export const fetchChannelById = async (id) => {
  const response = await api.get(`/channels/${id}`);
  return response.data;
};

export const pingStream = async (url) => {
  try {
    const response = await api.get('/stream/ping', {
      params: { url },
      timeout: 5000
    });
    return response.data;
  } catch (err) {
    return { success: false, online: false };
  }
};

export const resolveApiUrl = (targetUrl) => {
  if (!targetUrl) return '';
  if (apiBaseURL === '/mtv/api' && targetUrl.startsWith('/api/')) {
    return `/mtv${targetUrl}`;
  }
  return targetUrl;
};

export const getProxiedStreamUrl = (targetUrl) => {
  if (!targetUrl) return '';
  if (targetUrl.startsWith('/api/stream/') || targetUrl.startsWith('/mtv/api/stream/')) {
    return resolveApiUrl(targetUrl);
  }
  return `${apiBaseURL}/stream/proxy?url=${encodeURIComponent(targetUrl)}`;
};

// Admin API
export const adminApi = {
  login: async (password) => {
    const res = await api.post('/admin/login', { password });
    if (res.data?.token) {
      localStorage.setItem('mtv_admin_token', res.data.token);
    }
    return res.data;
  },
  logout: () => {
    localStorage.removeItem('mtv_admin_token');
  },
  isAuthenticated: () => {
    return Boolean(localStorage.getItem('mtv_admin_token'));
  },
  getChannels: async () => {
    const res = await api.get('/admin/channels');
    return res.data;
  },
  addServer: async (channelId, serverData) => {
    const res = await api.post(`/admin/channels/${channelId}/servers`, serverData);
    return res.data;
  },
  updateServer: async (channelId, serverId, serverData) => {
    const res = await api.put(`/admin/channels/${channelId}/servers/${serverId}`, serverData);
    return res.data;
  },
  deleteServer: async (channelId, serverId) => {
    const res = await api.delete(`/admin/channels/${channelId}/servers/${serverId}`);
    return res.data;
  },
  scanNewServers: async (channelId) => {
    const url = channelId ? `/admin/scan/${channelId}` : '/admin/scan';
    const res = await api.get(url);
    return res.data;
  },
  applyServer: async (channelId, server) => {
    const res = await api.post('/admin/apply-server', { channelId, server });
    return res.data;
  },
  healthCheckAll: async () => {
    const res = await api.get('/admin/health-check');
    return res.data;
  },
  getCronStatus: async () => {
    const res = await api.get('/admin/cron/status');
    return res.data;
  },
  triggerCron: async () => {
    const res = await api.post('/admin/cron/trigger');
    return res.data;
  }
};

export default api;
