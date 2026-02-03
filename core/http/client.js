import axios from "axios";
import { attachInterceptors } from "./interceptor.js";

export function createHttpClient(config = {}) {
  const instance = axios.create(config);
  attachInterceptors(instance);
  return instance;
}

export const httpClient = createHttpClient();
