import axios from "axios";

// Create Axios instance
const api = axios.create({
  baseURL: "http://localhost:8080", // your backend
  // headers: {
  //   "Content-Type": "application/json",
  // },
});

// Attach JWT token automatically for requests except /login and /register
api.interceptors.request.use((config) => {
  // Skip token for login/register endpoints
  if (config.url?.startsWith("/api/auth")) {
     return config;
   }
   console.log("Request going to:", config.url);

  const token = localStorage.getItem("token");

  console.log("Interceptor running. Token:", token);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
