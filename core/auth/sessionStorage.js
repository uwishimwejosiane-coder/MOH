const STORAGE_KEY = "moh-elearning-auth";

export function getStoredAuth() {
  const raw = sessionStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw);
  } catch (error) {
    sessionStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

export function setStoredAuth(auth) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
}

export function clearStoredAuth() {
  sessionStorage.removeItem(STORAGE_KEY);
}

export function getStoredToken() {
  return getStoredAuth()?.token || null;
}
