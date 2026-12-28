import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import axios from "axios";
import "./App.css";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { API_BASE_URL } from "./services/apiClient.js";

// Ensure legacy axios calls send HttpOnly auth cookies across origins
axios.defaults.withCredentials = true;

// Ensure legacy raw fetch() calls to our API send HttpOnly auth cookies
const originalFetch = window.fetch.bind(window);
const apiOrigin = new URL(API_BASE_URL).origin;
window.fetch = (input, init = {}) => {
  const url = typeof input === "string" ? input : input?.url || "";
  const isApiCall =
    url.startsWith(apiOrigin) || url.startsWith("http://localhost:8000");

  if (isApiCall) {
    return originalFetch(input, {
      ...init,
      credentials: init.credentials || "include",
    });
  }
  return originalFetch(input, init);
};

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>
);
