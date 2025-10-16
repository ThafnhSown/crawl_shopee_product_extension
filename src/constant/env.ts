export const ENV = {
  NODE_ENV: import.meta.env.MODE || "development",
  BASE_URL: import.meta.env.VITE_BASE_URL || "http://localhost:8000",
  API: import.meta.env.VITE_API || "/api/v1",
  LOGO_URL:
    import.meta.env.VITE_LOGO_URL ||
    "https://seller.shopgo.app/resource/public/logo/0a4f6882-4bbc-4cd8-9b02-17a3611fb25f.png",
};
