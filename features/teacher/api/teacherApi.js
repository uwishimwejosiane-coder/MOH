import { getAssignments, getMyCourses } from "../../../integrations/moodle/moodleClient.js";
import { toDomainTeacherDashboard } from "../../../integrations/moodle/mappers/toDomain.js";

export async function fetchTeacherDashboard() {
  const [courses, assignments] = await Promise.all([
    getMyCourses(),
    getAssignments()
  ]);

  return toDomainTeacherDashboard({
    courses,
    assignments
  });
}
