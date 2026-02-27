import axios from 'axios';
import config from '@/config';

const AUTH_API_URL = config.auth.apiUrl;
export const ROADMAP_API_URL = config.roadmap.apiUrl;
export const LEARNING_API_URL = config.learning.apiUrl;

const api = axios.create({
    baseURL: AUTH_API_URL, // Default to auth for existing calls
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add auth token
api.interceptors.request.use(
    (config) => {
        const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor to handle errors
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // If 401 and not already retried
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                const refreshToken = localStorage.getItem('refreshToken');
                if (!refreshToken) {
                    throw new Error('No refresh token');
                }

                // Call refresh endpoint using a clean axios instance to avoid interceptor loops
                const response = await axios.post(`${AUTH_API_URL}/auth/refresh-token`, {
                    refreshToken,
                });

                const { accessToken, refreshToken: newRefreshToken } = response.data;

                if (accessToken) {
                    localStorage.setItem('token', accessToken);
                    // Update refresh token if rotated
                    if (newRefreshToken) {
                        localStorage.setItem('refreshToken', newRefreshToken);
                    }

                    // Update header and retry
                    api.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
                    originalRequest.headers['Authorization'] = `Bearer ${accessToken}`;

                    return api(originalRequest);
                }
            } catch (refreshError) {
                // Refresh failed - logout
                if (typeof window !== 'undefined') {
                    localStorage.removeItem('token');
                    localStorage.removeItem('refreshToken');
                    localStorage.removeItem('user');
                    window.location.href = '/login';
                }
                return Promise.reject(refreshError);
            }
        }
        return Promise.reject(error);
    }
);

export const roadmapApi = {
    getUserRoadmaps: async (userId: string) => {
        const response = await axios.get(`${ROADMAP_API_URL}/roadmap/user/${userId}`);
        return response.data;
    },
    getRoadmapById: async (id: string) => {
        const response = await axios.get(`${ROADMAP_API_URL}/roadmap/detail/${id}`);
        return response.data;
    },
    updateRoadmap: async (id: string, updates: any) => {
        const response = await axios.patch(`${ROADMAP_API_URL}/roadmap/${id}`, updates);
        return response.data;
    },
    deleteRoadmap: async (id: string) => {
        const response = await axios.delete(`${ROADMAP_API_URL}/roadmap/${id}`);
        return response.data;
    },
    getUserProfile: async (userId: string) => {
        const response = await axios.get(`${ROADMAP_API_URL}/roadmap/profile/${userId}`);
        return response.data;
    },
    saveUserProfile: async (profileData: Record<string, unknown>) => {
        const response = await axios.post(`${ROADMAP_API_URL}/roadmap/profile/save`, profileData);
        return response.data;
    }
};

export default api;
