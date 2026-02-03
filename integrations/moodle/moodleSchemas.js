const ensureArray = (value) => (Array.isArray(value) ? value : []);

export function normalizeCourses(payload) {
  return ensureArray(payload?.courses || payload);
}

export function normalizeAssignments(payload) {
  return ensureArray(payload?.assignments || payload);
}

export function normalizeGrades(payload) {
  return ensureArray(payload?.grades || payload);
}

export function normalizeProfile(payload) {
  return ensureArray(payload?.users || payload);
}
