const toString = (value, fallback = "") => {
  if (value === null || value === undefined) {
    return fallback;
  }
  return String(value);
};

export function toDomainUser(moodleUser) {
  const user = moodleUser || {};
  return {
    id: toString(user.id),
    name: toString(user.fullname || user.name || user.username)
  };
}

export function toDomainCourse(moodleCourse) {
  const course = moodleCourse || {};
  return {
    id: toString(course.id),
    title: toString(course.fullname || course.shortname || course.title)
  };
}

export function toDomainAssignment(moodleAssignment) {
  const assignment = moodleAssignment || {};
  return {
    id: toString(assignment.id),
    title: toString(assignment.name || assignment.title)
  };
}

export function toDomainStudentDashboard(raw) {
  const source = raw || {};
  const profile = toDomainUser(source.profile || source.user);
  const courses = Array.isArray(source.courses)
    ? source.courses.map(toDomainCourse)
    : [];
  const assignments = Array.isArray(source.assignments)
    ? source.assignments.map(toDomainAssignment)
    : [];
  const grades = Array.isArray(source.grades)
    ? source.grades.map((grade, index) => ({
        id: toString(grade?.id ?? index),
        value: toString(grade?.value ?? grade?.grade ?? grade?.score)
      }))
    : [];

  return {
    profile,
    courses,
    assignments,
    grades
  };
}

export function toDomainTeacherDashboard(raw) {
  const source = raw || {};
  const courses = Array.isArray(source.courses)
    ? source.courses.map(toDomainCourse)
    : [];
  const assignments = Array.isArray(source.assignments)
    ? source.assignments.map(toDomainAssignment)
    : [];

  return {
    courses,
    assignments
  };
}

export function toDomainAdminDashboard(raw) {
  const source = raw || {};
  const profile = toDomainUser(source.profile || source.user);

  return {
    profile
  };
}
