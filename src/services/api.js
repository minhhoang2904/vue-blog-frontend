const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

class APIClient {
  constructor() {
    this.baseURL = API_BASE;
    this.accessToken = localStorage.getItem('accessToken');
  }

  setAccessToken(token) {
    this.accessToken = token;
    localStorage.setItem('accessToken', token);
  }

  getAccessToken() {
    return localStorage.getItem('accessToken');
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const token = this.getAccessToken();
    const config = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      }
    };

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json();
      if (!response.ok) {
        const errorMessage = data.error || data.message || 'Request failed';
        console.error(`API Error [${response.status}]:`, errorMessage, data);
        throw new Error(errorMessage);
      }
      return data;
    } catch (err) {
      // Re-throw if it's already our error
      if (err instanceof Error && err.status) {
        throw err;
      }
      // Otherwise wrap the error
      throw new Error(err.message || 'Network error or server is unreachable');
    }
  }

  // Auth endpoints
  auth = {
    register: (email, username, password) =>
      this.request('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, username, password })
      }),
    login: (email, password) =>
      this.request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      }),
    refresh: refreshToken =>
      this.request('/auth/refresh', {
        method: 'POST',
        body: JSON.stringify({ refreshToken })
      })
  };

  // Posts endpoints
  posts = {
    list: (page = 1, limit = 10) => this.request(`/posts?page=${page}&limit=${limit}`),
    create: (title, content) =>
      this.request('/posts', {
        method: 'POST',
        body: JSON.stringify({ title, content })
      }),
    get: id => this.request(`/posts/${id}`),
    update: (id, title, content) =>
      this.request(`/posts/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ title, content })
      }),
    delete: id =>
      this.request(`/posts/${id}`, {
        method: 'DELETE'
      })
  };

  // Comments endpoints
  comments = {
    list: postId => this.request(`/posts/${postId}/comments`),
    create: (postId, content) =>
      this.request('/comments', {
        method: 'POST',
        body: JSON.stringify({ postId, content })
      }),
    update: (id, content) =>
      this.request(`/comments/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ content })
      }),
    delete: id =>
      this.request(`/comments/${id}`, {
        method: 'DELETE'
      })
  };

  // Likes endpoints
  likes = {
    like: postId =>
      this.request('/likes', {
        method: 'POST',
        body: JSON.stringify({ postId })
      }),
    unlike: postId =>
      this.request(`/likes/${postId}`, {
        method: 'DELETE'
      })
  };

  // User endpoints
  users = {
    getProfile: userId => this.request(`/users/${userId}`),
    updateProfile: (userId, username, bio) =>
      this.request(`/users/${userId}`, {
        method: 'PUT',
        body: JSON.stringify({ username, bio })
      })
  };
}

export const apiClient = new APIClient();
