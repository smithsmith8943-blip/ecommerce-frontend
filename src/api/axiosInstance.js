import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Attach the token to every request
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Called once in main.jsx (avoids a circular import with the store)
export const setupInterceptors = (store, logout) => {
  axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
      const isLogin = error.config?.url?.includes("/auth/login");
      if (error.response?.status === 401 && !isLogin) {
        store.dispatch(logout());
        window.location.href = "/login";
      }
      return Promise.reject(error);
    }
  );
};

export default axiosInstance;