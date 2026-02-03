export const moodleEndpoints = {
  myCourses: () => "/webservice/rest/server.php?wsfunction=core_enrol_get_users_courses",
  assignments: () => "/webservice/rest/server.php?wsfunction=mod_assign_get_assignments",
  grades: () => "/webservice/rest/server.php?wsfunction=gradereport_user_get_grade_items",
  profile: () => "/webservice/rest/server.php?wsfunction=core_user_get_users_by_field"
};

export const moodleNotes = {
  myCourses: "Replace wsfunction with the Moodle WS function name you enable",
  assignments: "Placeholder endpoint for Moodle assignments",
  grades: "Placeholder endpoint for Moodle grades",
  profile: "Placeholder endpoint for Moodle profile"
};
