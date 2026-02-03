export const ROUTES = {
  root: "/",
  login: "/login",
  unauthorized: "/unauthorized",
  notFound: "*",
  student: {
    root: "/student",
    courses: "/student/courses",
    assignments: "/student/assignments",
    grades: "/student/grades"
  },
  teacher: {
    root: "/teacher",
    courses: "/teacher/courses",
    grading: "/teacher/grading",
    students: "/teacher/students"
  },
  admin: {
    root: "/admin",
    users: "/admin/users",
    reports: "/admin/reports"
  }
};

export const ROUTE_TITLES = {
  [ROUTES.student.root]: "Student Dashboard",
  [ROUTES.student.courses]: "My Courses",
  [ROUTES.student.assignments]: "Assignments",
  [ROUTES.student.grades]: "Grades",
  [ROUTES.teacher.root]: "Teacher Dashboard",
  [ROUTES.teacher.courses]: "Course Management",
  [ROUTES.teacher.grading]: "Grading",
  [ROUTES.teacher.students]: "Students",
  [ROUTES.admin.root]: "Admin Dashboard",
  [ROUTES.admin.users]: "User Management",
  [ROUTES.admin.reports]: "Reports"
};
