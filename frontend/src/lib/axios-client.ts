import axios from "axios";

import { getLocalStorage } from "@/helper/helper";
import { BASE_URL } from "@/constant";

const axiosClient = axios.create({
  baseURL: BASE_URL,
});

axiosClient.interceptors.request.use(
  (config) => {
    config.headers["X-Software-ID"] = "ECOMMERCE";
    config.headers["Content-Type"] = "multipart/form-data";

    if (config.data instanceof FormData) {
    } else {
      config.headers["Content-Type"] = "application/json";
    }

    const user_token = getLocalStorage("token") || null;
    const admin_token = getLocalStorage("admin_token") || null;

    if (user_token || admin_token) {
      const token = user_token || admin_token;
      config.headers["Authorization"] = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export { axiosClient };
