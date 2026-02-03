import axios from "axios";

export function normalizeError(error) {
  if (axios.isAxiosError(error)) {
    return {
      message: error.response?.data?.message || error.message || "Request failed",
      status: error.response?.status || 0,
      code: error.code || "AXIOS_ERROR",
      details: error.response?.data || null
    };
  }

  if (error instanceof Error) {
    return {
      message: error.message,
      status: 0,
      code: "JS_ERROR",
      details: null
    };
  }

  return {
    message: "Unknown error",
    status: 0,
    code: "UNKNOWN_ERROR",
    details: error || null
  };
}
