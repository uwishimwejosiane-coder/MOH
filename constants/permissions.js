import { ROLES } from "./roles.js";

export const PERMISSIONS = {
  [ROLES.student]: ["view_courses", "view_assignments", "view_grades"],
  [ROLES.teacher]: ["manage_courses", "grade_students", "view_students"],
  [ROLES.admin]: ["manage_users", "view_reports"]
};
