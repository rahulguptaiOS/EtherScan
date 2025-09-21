// api.ts
import axios from 'axios';
import Constants from 'expo-constants';

const { API_KEY, BASE_URL } = Constants.expoConfig?.extra ?? {};

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

export { API_KEY };
export default api;
