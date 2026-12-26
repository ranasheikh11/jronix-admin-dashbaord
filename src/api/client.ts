import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://jronix-software-solutions-backend-gold.vercel.app/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;
