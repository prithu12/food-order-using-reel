import axios from 'axios';

let fallbackHost = 'http://localhost:3000';
if (typeof window !== 'undefined' && window.location) {
  const protocol = window.location.protocol || 'http:';
  const hostname = window.location.hostname || 'localhost';
  fallbackHost = `${protocol}//${hostname}:3000`;
}

const BASE_URL = import.meta.env.VITE_API_URL || fallbackHost;

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

export default api;
