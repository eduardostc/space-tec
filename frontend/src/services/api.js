const API_URL = import.meta.env.VITE_API_URL || '/api';

class ApiService {
  constructor() {
    this.token = localStorage.getItem('access_token');
  }

  setToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('access_token', token);
    } else {
      localStorage.removeItem('access_token');
    }
  }

  getHeaders() {
    const headers = { 'Content-Type': 'application/json' };
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }
    return headers;
  }

  async request(endpoint, options = {}) {
    const response = await fetch(`${API_URL}${endpoint}`, {
      headers: this.getHeaders(),
      ...options,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: 'Erro de rede' }));
      throw new Error(error.detail || `HTTP ${response.status}`);
    }

    if (response.status === 204) return null;
    return response.json();
  }

  // Public Feed
  async getFeed(filters = {}) {
    const params = new URLSearchParams();
    if (filters.actor_type) params.set('actor_type', filters.actor_type);
    if (filters.category) params.set('category', filters.category);
    const query = params.toString() ? `?${params.toString()}` : '';
    return this.request(`/activities/feed${query}`);
  }

  // Profile
  async getMyProfile() {
    return this.request('/profiles/me');
  }

  async updateProfile(data) {
    return this.request('/profiles/me', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Activities
  async getMyActivities() {
    return this.request('/activities/mine');
  }

  async createActivity(data) {
    return this.request('/activities/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateActivity(id, data) {
    return this.request(`/activities/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteActivity(id) {
    return this.request(`/activities/${id}`, {
      method: 'DELETE',
    });
  }
}

export const api = new ApiService();
export default api;
