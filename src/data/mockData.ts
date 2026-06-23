import type {
  User,
  StudentData,
  TeacherData,
  AdminData,
  ClassData,
  SubjectInfo,
  Subject,
  Grade,
  Attendance,
  TeacherNote,
  Notification,
  Schedule,
} from '@/types'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
const now = new Date()
const currentDate = now.toISOString().split('T')[0]

function generateSchedule(): Schedule[] {
  const subjects = ['Mathematics', 'Physics', 'Chemistry', 'English', 'History']
  return subjects.map((_, i) => ({
    day: days[i % 5],
    startTime: `${8 + i}:00`,
    endTime: `${9 + i}:00`,
    room: `Room ${100 + i * 10}`,
  }))
}

const adminUser: User = {
  id: 'admin-1',
  name: 'Dr. Ahmed Al-Rashid',
  email: 'admin@edumanage.sch',
  role: 'admin',
}

const teacherUsers: User[] = [
  { id: 'teacher-1', name: 'Mr. Khaled Hassan', email: 'khaled@edumanage.sch', role: 'teacher' },
  { id: 'teacher-2', name: 'Ms. Sara Nasser', email: 'sara@edumanage.sch', role: 'teacher' },
  { id: 'teacher-3', name: 'Mr. Omar Fahad', email: 'omar@edumanage.sch', role: 'teacher' },
  { id: 'teacher-4', name: 'Ms. Lina Yousef', email: 'lina@edumanage.sch', role: 'teacher' },
]

const studentUsers: User[] = [
  { id: 'student-1', name: 'Ali Mohammed', email: 'ali@edumanage.sch', role: 'student' },
  { id: 'student-2', name: 'Fatima Noor', email: 'fatima@edumanage.sch', role: 'student' },
  { id: 'student-3', name: 'Omar Khaled', email: 'omar.k@edumanage.sch', role: 'student' },
  { id: 'student-4', name: 'Hind Salman', email: 'hind@edumanage.sch', role: 'student' },
  { id: 'student-5', name: 'Saeed Ahmed', email: 'saeed@edumanage.sch', role: 'student' },
  { id: 'student-6', name: 'Noora Ali', email: 'noora@edumanage.sch', role: 'student' },
  { id: 'student-7', name: 'Faisal Turki', email: 'faisal@edumanage.sch', role: 'student' },
  { id: 'student-8', name: 'Lama Bandar', email: 'lama@edumanage.sch', role: 'student' },
  { id: 'student-9', name: 'Majed Saad', email: 'majed@edumanage.sch', role: 'student' },
  { id: 'student-10', name: 'Rana Sami', email: 'rana@edumanage.sch', role: 'student' },
]

const subjectList: SubjectInfo[] = [
  { id: 'subj-1', name: 'Mathematics', code: 'MATH101', credits: 4, teacherId: 'teacher-1', teacherName: 'Mr. Khaled Hassan' },
  { id: 'subj-2', name: 'Physics', code: 'PHYS101', credits: 3, teacherId: 'teacher-2', teacherName: 'Ms. Sara Nasser' },
  { id: 'subj-3', name: 'Chemistry', code: 'CHEM101', credits: 3, teacherId: 'teacher-3', teacherName: 'Mr. Omar Fahad' },
  { id: 'subj-4', name: 'English', code: 'ENG101', credits: 2, teacherId: 'teacher-4', teacherName: 'Ms. Lina Yousef' },
  { id: 'subj-5', name: 'History', code: 'HIST101', credits: 2, teacherId: 'teacher-1', teacherName: 'Mr. Khaled Hassan' },
  { id: 'subj-6', name: 'Computer Science', code: 'CS101', credits: 3, teacherId: 'teacher-2', teacherName: 'Ms. Sara Nasser' },
]

function createSubjects(_studentId: string): Subject[] {
  return subjectList.slice(0, 5).map((s) => ({
    id: s.id,
    name: s.name,
    code: s.code,
    teacherId: s.teacherId!,
    teacherName: s.teacherName!,
    credits: s.credits,
    schedule: generateSchedule(),
  }))
}

function createGrades(_studentId: string): Grade[] {
  return subjectList.slice(0, 5).map((s) => {
    const assignments = Math.floor(Math.random() * 20) + 80
    const midterm = Math.floor(Math.random() * 20) + 75
    const final = Math.floor(Math.random() * 20) + 78
    const total = Math.round((assignments * 0.3 + midterm * 0.3 + final * 0.4))
    let grade = ''
    if (total >= 90) grade = 'A'
    else if (total >= 80) grade = 'B'
    else if (total >= 70) grade = 'C'
    else if (total >= 60) grade = 'D'
    else grade = 'F'
    return {
      subjectId: s.id,
      subjectName: s.name,
      assignments,
      midterm,
      final,
      total,
      grade,
      semester: 'Semester 1',
    }
  })
}

function createAttendance(): Attendance[] {
  const records: Attendance[] = []
  for (let i = 0; i < 30; i++) {
    const d = new Date(now)
    d.setDate(d.getDate() - i)
    if (d.getDay() === 5 || d.getDay() === 6) continue
    const rand = Math.random()
    let status: Attendance['status'] = 'present'
    if (rand < 0.05) status = 'absent'
    else if (rand < 0.1) status = 'late'
    else if (rand < 0.12) status = 'excused'
    records.push({
      date: d.toISOString().split('T')[0],
      status,
      subjectName: subjectList[i % 5].name,
    })
  }
  return records
}

function createTeacherNotes(): TeacherNote[] {
  return [
    { id: 'note-1', subjectId: 'subj-1', subjectName: 'Mathematics', content: 'Great progress in algebra. Keep practicing calculus problems.', date: '2026-06-20' },
    { id: 'note-2', subjectId: 'subj-2', subjectName: 'Physics', content: 'Needs to improve on mechanics. Please review chapter 4.', date: '2026-06-18' },
    { id: 'note-3', subjectId: 'subj-4', subjectName: 'English', content: 'Excellent essay writing skills. Participates well in class.', date: '2026-06-15' },
  ]
}

function createNotifications(role: string): Notification[] {
  const base = [
    { id: 'notif-1', title: 'Exam Schedule Updated', message: 'Final exams will begin on June 30th. Check your schedule.', type: 'info' as const, date: '2026-06-22', read: false },
    { id: 'notif-2', title: 'School Assembly', message: 'There will be a school assembly on Sunday at 7:30 AM.', type: 'warning' as const, date: '2026-06-21', read: false },
    { id: 'notif-3', title: 'Grade Submission Deadline', message: 'All grades must be submitted by June 28th.', type: 'success' as const, date: '2026-06-19', read: true },
  ]
  if (role === 'admin') {
    base.push(
      { id: 'notif-a1', title: 'New Teacher Application', message: '3 new teacher applications pending review.', type: 'info' as const, date: '2026-06-23', read: false },
      { id: 'notif-a2', title: 'Budget Report', message: 'Monthly budget report is ready for review.', type: 'success' as const, date: '2026-06-22', read: true },
    )
  }
  return base
}

export const studentDataList: StudentData[] = studentUsers.map((u) => ({
  id: u.id,
  userId: u.id,
  name: u.name,
  classId: 'class-1',
  className: 'Grade 10-A',
  grade: 10,
  section: 'A',
  subjects: createSubjects(u.id),
  grades: createGrades(u.id),
  attendance: createAttendance(),
  teacherNotes: createTeacherNotes(),
  notifications: createNotifications('student'),
}))

export const teacherDataList: TeacherData[] = teacherUsers.map((t, _i) => ({
  id: t.id,
  userId: t.id,
  name: t.name,
  email: t.email,
  subjects: subjectList.filter((s) => s.teacherId === t.id).map((s) => ({
    id: s.id,
    name: s.name,
    code: s.code,
    teacherId: s.teacherId!,
    teacherName: s.teacherName!,
    credits: s.credits,
    schedule: generateSchedule(),
  })),
  assignedClasses: ['Grade 10-A', 'Grade 10-B', 'Grade 11-A'],
  notifications: createNotifications('teacher'),
}))

export const adminData: AdminData = {
  totalStudents: 120,
  totalTeachers: 8,
  attendanceRate: 94.5,
  academicPerformance: 87.2,
  students: studentDataList,
  teachers: teacherDataList,
  notifications: createNotifications('admin'),
}

export const classesData: ClassData[] = [
  { id: 'class-1', name: 'Grade 10-A', grade: 10, section: 'A', studentCount: 25, teacherId: 'teacher-1' },
  { id: 'class-2', name: 'Grade 10-B', grade: 10, section: 'B', studentCount: 23, teacherId: 'teacher-2' },
  { id: 'class-3', name: 'Grade 11-A', grade: 11, section: 'A', studentCount: 20, teacherId: 'teacher-3' },
  { id: 'class-4', name: 'Grade 11-B', grade: 11, section: 'B', studentCount: 22, teacherId: 'teacher-4' },
  { id: 'class-5', name: 'Grade 12-A', grade: 12, section: 'A', studentCount: 18 },
  { id: 'class-6', name: 'Grade 12-B', grade: 12, section: 'B', studentCount: 12 },
]

export const allUsers: User[] = [adminUser, ...teacherUsers, ...studentUsers]

export const subjectInfoList: SubjectInfo[] = subjectList

export { adminUser, teacherUsers, studentUsers, subjectList, currentDate }
