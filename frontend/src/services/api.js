import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000/api";

const client = axios.create({
  baseURL: API_BASE,
  timeout: 8000,
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem("optimind_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

client.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response && err.response.status === 401) {
      localStorage.removeItem("optimind_token");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  },
);

export default client;
