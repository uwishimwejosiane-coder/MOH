import { getAssignments, getGrades, getMyCourses, getProfile } from "../../../integrations/moodle/moodleClient.js";
import { toDomainStudentDashboard } from "../../../integrations/moodle/mappers/toDomain.js";

export async function fetchStudentDashboard() {
  const [profile, courses, assignments, grades] = await Promise.all([
    getProfile(),
    getMyCourses(),
    getAssignments(),
    getGrades()
  ]);

  return toDomainStudentDashboard({
    profile,
    courses,
    assignments,
    grades
  });
}
