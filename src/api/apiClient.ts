import axios from "axios";
import * as SecureStore from "expo-secure-store";
const apiClient = axios.create({
  baseURL: process.env.EXPO_PUBLIC_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

apiClient.interceptors.request.use(
  async (config) => {
    const token = await SecureStore.getItemAsync("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  },
);

apiClient.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response && error.response.status == 401) {
      console.log("Unauthorised! logging out ...");
    }

    return Promise.reject(error);
  },
);

export default apiClient;
