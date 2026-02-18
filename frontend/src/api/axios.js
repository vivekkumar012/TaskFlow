import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use((config) => {
    const auth = JSON.parse(localStorage.getItem('auth') || 'null');
    if (auth?.token) config.headers.Authorization = `Bearer ${auth.token}`;
    return config;
});

api.interceptors.response.use(
    (res) => res,
    async (err) => {
        if (err.response?.status === 401) {
            const { default: store } = await import('../store');
            store.dispatch({ type: 'auth/logout' });
        }
        return Promise.reject(err);
    }
);

export default api;