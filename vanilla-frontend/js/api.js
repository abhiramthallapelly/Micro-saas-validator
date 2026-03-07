const API_BASE_URL = 'http://localhost:8080/api/v1';

const api = {
    async request(endpoint, options = {}) {
        const token = localStorage.getItem('token');
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers,
        };

        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            ...options,
            headers,
        });

        if (response.status === 401) {
            localStorage.removeItem('token');
            if (!window.location.pathname.includes('login.html')) {
                window.location.href = 'login.html';
            }
        }

        let data;
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            data = await response.json();
        } else {
            const text = await response.text();
            data = { message: text };
        }

        if (!response.ok) {
            throw new Error(data.message || 'Something went wrong');
        }

        return data;
    },

    auth: {
        login: (credentials) => api.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials),
        }),
        register: (userData) => api.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify(userData),
        }),
        me: () => api.request('/auth/me'),
    },

    ideas: {
        getAll: () => api.request('/ideas'),
        create: (idea) => api.request('/ideas', {
            method: 'POST',
            body: JSON.stringify(idea),
        }),
        analyze: (id) => api.request(`/ideas/${id}/analysis`, {
            method: 'POST',
        }),
        delete: (id) => api.request(`/ideas/${id}`, {
            method: 'DELETE',
        }),
    }
};

window.api = api;
