import { create } from 'zustand'
import type { SubjectInfo, ClassData } from '@/types'
import { studentDataList, teacherDataList, adminData, classesData, subjectInfoList } from '@/data/mockData'

interface AppState {
  students: typeof studentDataList
  teachers: typeof teacherDataList
  adminData: typeof adminData
  classes: ClassData[]
  subjects: SubjectInfo[]
  updateStudent: (id: string, data: Partial<(typeof studentDataList)[0]>) => void
  addStudent: (student: (typeof studentDataList)[0]) => void
  removeStudent: (id: string) => void
  updateTeacher: (id: string, data: Partial<(typeof teacherDataList)[0]>) => void
  updateGrade: (studentId: string, subjectId: string, grade: Partial<(typeof studentDataList)[0]['grades'][0]>) => void
  markAttendance: (studentId: string, record: (typeof studentDataList)[0]['attendance'][0]) => void
  addNotification: (userId: string, notification: (typeof studentDataList)[0]['notifications'][0]) => void
}

export const useStore = create<AppState>((set) => ({
  students: studentDataList,
  teachers: teacherDataList,
  adminData,
  classes: classesData,
  subjects: subjectInfoList,
  updateStudent: (id, data) =>
    set((state) => ({
      students: state.students.map((s) => (s.id === id ? { ...s, ...data } : s)),
    })),
  addStudent: (student) =>
    set((state) => ({
      students: [...state.students, student],
    })),
  removeStudent: (id) =>
    set((state) => ({
      students: state.students.filter((s) => s.id !== id),
    })),
  updateTeacher: (id, data) =>
    set((state) => ({
      teachers: state.teachers.map((t) => (t.id === id ? { ...t, ...data } : t)),
    })),
  updateGrade: (studentId, subjectId, grade) =>
    set((state) => ({
      students: state.students.map((s) =>
        s.id === studentId
          ? {
              ...s,
              grades: s.grades.map((g) =>
                g.subjectId === subjectId ? { ...g, ...grade, total: grade.total ?? g.total } : g
              ),
            }
          : s
      ),
    })),
  markAttendance: (studentId, record) =>
    set((state) => ({
      students: state.students.map((s) =>
        s.id === studentId ? { ...s, attendance: [...s.attendance, record] } : s
      ),
    })),
  addNotification: (userId, notification) =>
    set((state) => {
      const updateStudents = state.students.map((s) =>
        s.userId === userId ? { ...s, notifications: [notification, ...s.notifications] } : s
      )
      const updateTeachers = state.teachers.map((t) =>
        t.userId === userId ? { ...t, notifications: [notification, ...t.notifications] } : t
      )
      return {
        students: updateStudents,
        teachers: updateTeachers,
        adminData: {
          ...state.adminData,
          notifications: [notification, ...state.adminData.notifications],
        },
      }
    }),
}))
