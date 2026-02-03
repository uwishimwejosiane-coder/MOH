export function normalizeAppError(err) {
  if (!err) {
    return { message: "Unknown error", code: "UNKNOWN", details: null };
  }

  if (typeof err === "string") {
    return { message: err, code: "UNKNOWN", details: null };
  }

  const message = err.message || "Unknown error";
  const code = err.code || err.status || "UNKNOWN";
  const details = err.details || err.response?.data || null;

  return { message, code, details };
}
