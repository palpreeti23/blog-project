const config = {
  // Base URL of the blog API. In development Vite proxies /api to the server
  // (see vite.config.js). Set VITE_API_URL when the API lives on another domain.
  apiUrl: (import.meta.env.VITE_API_URL || "/api").replace(/\/+$/, ""),
};

export default config;
