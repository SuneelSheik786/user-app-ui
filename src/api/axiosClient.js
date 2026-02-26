// src/api/axiosClient.js
import axios from "axios";

const axiosClient = axios.create({
  baseURL: "https://localhost:7114/api", // backend base URL
});

// axiosClient.interceptors.request.use(async (config) => {
//   const token = await acquireToken(); // from MSAL/Auth0
//   config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });


export default axiosClient;