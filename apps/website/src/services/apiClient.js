import axios from "axios";
import { API_URL } from "@/lib/env";

const apiClient = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  timeout: 15000,
});

// Single-flight refresh lock so parallel 401 responses trigger only one refresh call
let isRefreshing = false;
let pendingQueue = [];

const flushQueue = (error) => {
  pendingQueue.forEach((promise) => {
    if (error) promise.reject(error);
    else promise.resolve();
  });
  pendingQueue = [];
};

const SKIP_REFRESH_PATHS = [
  "/auth/login",
  "/auth/sign-up",
  "/auth/refresh-token",
  "/auth/logout",
  "/auth/forgot-password",
  "/auth/verify-otp",
  "/auth/resend-otp",
  "/auth/reset-password",
];

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;
    const requestUrl = originalRequest?.url || "";

    const shouldSkip = SKIP_REFRESH_PATHS.some((path) =>
      requestUrl.includes(path)
    );

    if (status === 401 && !originalRequest?._retry && !shouldSkip) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          pendingQueue.push({ resolve, reject });
        }).then(() => apiClient(originalRequest));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        await apiClient.post("/auth/refresh-token");
        flushQueue(null);
        return apiClient(originalRequest);
      } catch (refreshError) {
        flushQueue(refreshError);
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;
