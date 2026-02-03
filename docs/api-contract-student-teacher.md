# API Contract: Student & Teacher Screens

This document defines the backend handoff contract for UI-facing service
functions. It lists only fields used by the current UI.

## Student services

### getDashboardSummary()
**Returns (domain shape):**
- profile: { id: string, name: string }
- courses: Array<{ id: string, title: string, progress?: number|string|null }>
- assignments: Array<{ id: string, title: string }>
- grades: Array<{ id: string, value: string }>

**UI usage:**
- profile.name greeting
- courses.length stats + preview list (title, id, progress)
- assignments.length stats + first assignment title
- grades.length stats

**Moodle mapping notes:**
- Profile: Moodle user fullname/name/username -> profile.name
- Courses: Moodle course fullname/shortname/title -> title
- Assignments: Moodle assignment name/title -> title
- Grades: Moodle grade value/grade/score -> value

### listCourses()
**Returns (domain shape):**
- Array<{ id: string, title: string, progress?: number|string|null }>

**UI usage:**
- Filter by title
- Table row: title, id, progress pill

**Moodle mapping notes:**
- Courses list likely from Moodle enrolled courses endpoint
- Progress derived from completion/grade progress if available

## Teacher services

### getDashboardSummary()
**Returns (domain shape):**
- courses: Array<{ id: string, title: string }>
- assignments: Array<{ id: string, title: string }>

**UI usage:**
- courses.length stats + preview list (title, id)
- assignments.length stats + first assignment title

**Moodle mapping notes:**
- Courses: Moodle course fullname/shortname/title -> title
- Assignments: Moodle assignment name/title -> title

### listCourses()
**Returns (domain shape):**
- Array<{ id: string, title: string, status?: string, progress?: number|string|null }>

**UI usage:**
- Filter by title
- Table row: title, id, status, progress

**Moodle mapping notes:**
- Status derived from course visibility/state if available
- Progress derived from completion/grade progress if available
