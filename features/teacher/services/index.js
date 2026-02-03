import { fetchTeacherDashboard } from "../api/teacherApi.js";

export async function getDashboardSummary() {
  return fetchTeacherDashboard();
}

export async function listCourses() {
  try {
    const data = await fetchTeacherDashboard();
    return data.courses || [];
  } catch (error) {
    return [];
  }
}
