// src/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "https://2495792ac975.ngrok-free.app", // backend Laravel
  withCredentials: true,            // ต้องใช้กับ Sanctum
});

// เพิ่ม interceptor เพื่อแนบ token ไปกับทุก request
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
