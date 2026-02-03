import { ROUTES } from "../constants/routes.js";
import { ROLES } from "../constants/roles.js";
import { managerNavItems } from "../features/manager/layout/nav.js";

export function getDefaultRouteForRole(role) {
  switch (role) {
    case ROLES.teacher:
      return ROUTES.teacher.root;
    case ROLES.admin:
      return ROUTES.admin.root;
    case ROLES.student:
    default:
      return ROUTES.student.root;
  }
}

export function getNavItemsForRole(role) {
  if (role === ROLES.teacher) {
    return [
      { label: "Dashboard", to: ROUTES.teacher.root },
      { label: "Courses", to: ROUTES.teacher.courses },
      { label: "Grading", to: ROUTES.teacher.grading },
      { label: "Students", to: ROUTES.teacher.students }
    ];
  }
  if (role === ROLES.manager) {
    return managerNavItems;
  }
  if (role === ROLES.admin) {
    return [
      { label: "Dashboard", to: ROUTES.admin.root },
      { label: "Users", to: ROUTES.admin.users },
      { label: "Reports", to: ROUTES.admin.reports }
    ];
  }
  return [
    { label: "Dashboard", to: ROUTES.student.root },
    { label: "Courses", to: ROUTES.student.courses },
    { label: "Assignments", to: ROUTES.student.assignments },
    { label: "Grades", to: ROUTES.student.grades }
  ];
}
