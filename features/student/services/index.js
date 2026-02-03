import { fetchStudentDashboard } from "../api/studentApi.js";

let dashboardPromise = null;
let dashboardPromiseTimer = null;
const DASHBOARD_CACHE_MS = 3000;

function normalizeDashboard(data) {
  return {
    profile: data?.profile || {},
    courses: Array.isArray(data?.courses) ? data.courses : [],
    assignments: Array.isArray(data?.assignments) ? data.assignments : [],
    grades: Array.isArray(data?.grades) ? data.grades : []
  };
}

function clearDashboardPromise() {
  if (dashboardPromiseTimer) {
    clearTimeout(dashboardPromiseTimer);
    dashboardPromiseTimer = null;
  }
  dashboardPromise = null;
}

function getDashboardOnce() {
  if (!dashboardPromise) {
    dashboardPromise = fetchStudentDashboard()
      .then((data) => normalizeDashboard(data))
      .catch(() => normalizeDashboard(null))
      .finally(() => {
        dashboardPromiseTimer = setTimeout(clearDashboardPromise, DASHBOARD_CACHE_MS);
      });
  }
  return dashboardPromise;
}

export async function getDashboardSummary() {
  return getDashboardOnce();
}

export async function listCourses() {
  const data = await getDashboardOnce();
  return data.courses;
}

export async function listAssignments() {
  const data = await getDashboardOnce();
  return data.assignments;
}
