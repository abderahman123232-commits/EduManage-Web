export type Role = 'student' | 'teacher' | 'admin'

export interface User {
  id: string
  name: string
  email: string
  role: Role
  avatar?: string
}

export interface Subject {
  id: string
  name: string
  code: string
  teacherId: string
  teacherName: string
  credits: number
  schedule: Schedule[]
}

export interface Schedule {
  day: string
  startTime: string
  endTime: string
  room: string
}

export interface Grade {
  subjectId: string
  subjectName: string
  assignments: number
  midterm: number
  final: number
  total: number
  grade: string
  semester: string
}

export interface Attendance {
  date: string
  status: 'present' | 'absent' | 'late' | 'excused'
  subjectId?: string
  subjectName?: string
}

export interface TeacherNote {
  id: string
  subjectId: string
  subjectName: string
  content: string
  date: string
}

export interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'warning' | 'success' | 'error'
  date: string
  read: boolean
}

export interface StudentData {
  id: string
  userId: string
  name: string
  classId: string
  className: string
  grade: number
  section: string
  subjects: Subject[]
  grades: Grade[]
  attendance: Attendance[]
  teacherNotes: TeacherNote[]
  notifications: Notification[]
}

export interface TeacherData {
  id: string
  userId: string
  name: string
  email: string
  subjects: Subject[]
  assignedClasses: string[]
  notifications: Notification[]
}

export interface AdminData {
  totalStudents: number
  totalTeachers: number
  attendanceRate: number
  academicPerformance: number
  students: StudentData[]
  teachers: TeacherData[]
  notifications: Notification[]
}

export interface ClassData {
  id: string
  name: string
  grade: number
  section: string
  studentCount: number
  teacherId?: string
}

export interface SubjectInfo {
  id: string
  name: string
  code: string
  credits: number
  teacherId?: string
  teacherName?: string
}
