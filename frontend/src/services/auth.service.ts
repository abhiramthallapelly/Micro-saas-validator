import api from './api';

export const authService = {
    login: async (credentials: any) => {
        const response = await api.post('/auth/login', credentials);
        if (response.data.accessToken) {
            localStorage.setItem('token', response.data.accessToken);
        }
        return response.data;
    },
    register: async (userData: any) => {
        const response = await api.post('/auth/register', userData);
        return response.data;
    },
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },
    getMe: async () => {
        const response = await api.get('/auth/me');
        return response.data;
    },
};

export const ideaService = {
    createIdea: async (ideaData: any) => {
        const response = await api.post('/ideas', ideaData);
        return response.data;
    },
    getMyIdeas: async () => {
        const response = await api.get('/ideas');
        return response.data.content || [];
    },
    analyzeIdea: async (ideaId: string) => {
        const response = await api.post(`/ideas/${ideaId}/analysis`);
        return response.data;
    },
};
