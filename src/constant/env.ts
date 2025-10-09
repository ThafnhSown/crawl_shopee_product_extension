export const ENV = {
  NODE_ENV: import.meta.env.MODE || "development",
  BASE_URL: import.meta.env.VITE_BASE_URL || "http://localhost:8000",
  API: import.meta.env.VITE_API || "/api/v1",
};
