import axios from "axios";

import {
  API_URL
} from "../config/environment";

const api = axios.create({
  baseURL: API_URL,

  timeout: 30000,

  headers: {
    Accept: "application/json"
  }
});

api.interceptors.response.use(
  response => response,

  error => {
    return Promise.reject(error);
  }
);

export default api;
