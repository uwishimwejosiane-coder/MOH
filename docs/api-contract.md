# API Contract: Portal Services

This document defines UI-facing service functions and domain return shapes.
Only fields referenced by current screens are listed.

## Student

### getDashboardSummary()
**Returns:**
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
- Profile: user fullname/name/username -> profile.name
- Courses: course fullname/shortname/title -> title
- Assignments: assignment name/title -> title
- Grades: value/grade/score -> value

### listCourses()
**Returns:**
- Array<{ id: string, title: string, progress?: number|string|null }>

**UI usage:**
- filter by title
- table row: title, id, progress

**Moodle mapping notes:**
- Enrolled courses endpoint; progress from completion or grade if available

## Teacher

### getDashboardSummary()
**Returns:**
- courses: Array<{ id: string, title: string, learners?: number, students?: number, studentCount?: number }>
- assignments: Array<{ id: string, title: string }>

**UI usage:**
- courses.length stats + preview list (title, id)
- assignments.length stats + first assignment title
- students count summed from learners/students/studentCount

**Moodle mapping notes:**
- Courses: course fullname/shortname/title -> title
- Assignments: assignment name/title -> title

### listCourses()
**Returns:**
- Array<{ id: string, title: string, status?: string, learners?: number, students?: number, studentCount?: number }>

**UI usage:**
- filter by title
- table row: title, id, status, learners

**Moodle mapping notes:**
- Status from course visibility/state if available
- Learners from enrolled users count if available

## Course Creator

### listDashboardStats()
**Returns:**
- Array<{ id: string, label: string, value: string|number }>

**UI usage:**
- summary cards

**Mapping notes:**
- Not sourced from Moodle; internal authoring system

### listLibraryItems()
**Returns:**
- Array<{ id: string, title: string, type: string, status: string }>

**UI usage:**
- content library table

**Mapping notes:**
- Not sourced from Moodle; content repository

### listBuilderSteps()
**Returns:**
- Array<{ id: string, title: string, description: string }>

**UI usage:**
- course builder cards

**Mapping notes:**
- Internal workflow definitions

### listPublishingSummary()
**Returns:**
- Array<{ id: string, label: string, value: string|number }>

**UI usage:**
- publishing cards

**Mapping notes:**
- Internal publishing pipeline

## Manager

### listQuickStats()
**Returns:**
- Array<{ id: string, metric: string, value: string|number }>

**UI usage:**
- quick stats table

**Mapping notes:**
- Aggregated internal analytics

### listUsers()
**Returns:**
- Array<{ id: string, name: string, email: string, role: string, status: string }>

**UI usage:**
- users table + filter by name/email

**Mapping notes:**
- Not Moodle; identity directory

## Site Admin

### listOverviewStats()
**Returns:**
- Array<{ id: string, label: string, value: string|number }>

**UI usage:**
- overview cards

**Mapping notes:**
- Not Moodle; platform telemetry

### listInstitutions()
**Returns:**
- Array<{ id: string, name: string, region: string, status: string }>

**UI usage:**
- institutions table

**Mapping notes:**
- Not Moodle; tenant registry

### listSystemHealth()
**Returns:**
- Array<{ id: string, label: string, value: string, detail: string }>

**UI usage:**
- system health cards

**Mapping notes:**
- Not Moodle; ops metrics

### listAuditLogs()
**Returns:**
- Array<{ id: string, time: string, actor: string, action: string, status: string }>

**UI usage:**
- audit logs table

**Mapping notes:**
- Not Moodle; audit service
