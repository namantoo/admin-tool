/**
 * Axios instance — all API calls go through here.
 * The base URL is pulled from APP_CONFIG so it's one place to change.
 */
import axios from "axios";
import Cookies from "js-cookie";
import { APP_CONFIG } from "@/config/app";

export const api = axios.create({
  baseURL: APP_CONFIG.apiUrl,
  headers: { "Content-Type": "application/json" },
});

// Attach token from cookie on every request
api.interceptors.request.use((config) => {
  const token = Cookies.get("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Redirect to login on 401
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && typeof window !== "undefined") {
      Cookies.remove("token");
      Cookies.remove("user");
      window.location.href = "/auth/login";
    }
    return Promise.reject(err);
  }
);

// ---- Auth ----
export const authApi = {
  login: (email: string, password: string) =>
    api.post("/api/auth/login", { email, password }),
  register: (name: string, email: string, password: string) =>
    api.post("/api/auth/register", { name, email, password }),
};

// ---- Users ----
export const usersApi = {
  getAll: () => api.get("/api/users"),
  getById: (id: number) => api.get(`/api/users/${id}`),
  update: (id: number, data: { name?: string; role?: string; active?: boolean }) =>
    api.put(`/api/users/${id}`, data),
  delete: (id: number) => api.delete(`/api/users/${id}`),
};

// ---- Dashboard ----
export const dashboardApi = {
  getStats: () => api.get("/api/dashboard/stats"),
};
