import axios from "axios";

import { getLocalStorage } from "@/helper/helper";
const base_url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/api`;

const axiosClient = axios.create({
  baseURL: base_url,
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
