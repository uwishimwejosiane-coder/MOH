export function can(permissions, key) {
  if (process.env.NODE_ENV !== "production") {
    if (!permissions || permissions.length === 0) {
      return true;
    }
  }

  if (!permissions || !key) {
    return false;
  }

  return permissions.includes(key);
}
