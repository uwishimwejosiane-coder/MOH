import { fetchStudentDashboard } from "../api/studentApi.js";

export async function getStudentDashboard() {
  return fetchStudentDashboard();
}
