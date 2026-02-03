export function mapCourses(courses) {
  return courses.map((course) => ({
    id: course.id ?? course.courseid ?? "course",
    title: course.fullname || course.shortname || "Untitled Course",
    progress: course.progress ?? 0
  }));
}

export function mapAssignments(assignments) {
  return assignments.map((assignment) => ({
    id: assignment.id ?? assignment.assignid ?? "assignment",
    title: assignment.name || "Assignment",
    dueDate: assignment.duedate || null
  }));
}

export function mapGrades(grades) {
  return grades.map((grade) => ({
    id: grade.id ?? grade.itemid ?? "grade",
    title: grade.itemname || "Grade",
    value: grade.gradeformatted || grade.grade || "N/A"
  }));
}

export function mapProfile(profileList) {
  const profile = profileList[0] || {};
  return {
    id: profile.id || "user",
    name: profile.fullname || "User",
    email: profile.email || "user@example.com"
  };
}
