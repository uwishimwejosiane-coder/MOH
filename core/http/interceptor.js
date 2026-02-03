import { getStoredToken } from "../auth/sessionStorage.js";
import { normalizeError } from "../errors/normalizeError.js";

export function attachInterceptors(instance) {
  instance.interceptors.request.use((config) => {
    const token = getStoredToken();
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`
      };
    }
    return config;
  });

  instance.interceptors.response.use(
    (response) => response,
    (error) => Promise.reject(normalizeError(error))
  );
}
