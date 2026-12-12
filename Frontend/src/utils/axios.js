import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || '';

const axiosClient = axios.create({
    baseURL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json'
    }
});

// These endpoints answer 401 as part of normal use (bad password, not logged in yet),
// so a 401 from them doesn't mean an existing session just expired.
const AUTH_ENDPOINTS = ['/userAuth/login', '/userAuth/register', '/userAuth/checkAuth', '/userAuth/logout'];

let unauthorizedHandler = null;

// Registered from main.jsx so this module doesn't import the store (which would be circular).
export const setUnauthorizedHandler = (handler) => {
    unauthorizedHandler = handler;
};

axiosClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const url = error.config?.url || '';
        if (error.response?.status === 401 && !AUTH_ENDPOINTS.includes(url) && unauthorizedHandler) {
            unauthorizedHandler();
        }
        return Promise.reject(error);
    }
);

export default axiosClient;
