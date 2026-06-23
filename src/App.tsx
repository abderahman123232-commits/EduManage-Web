import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { LoginPage } from '@/pages/auth/LoginPage'
import { RoleSelectPage } from '@/pages/auth/RoleSelectPage'

import { StudentDashboard } from '@/pages/student/StudentDashboard'
import { StudentSchedule } from '@/pages/student/StudentSchedule'
import { StudentGrades } from '@/pages/student/StudentGrades'
import { StudentAttendance } from '@/pages/student/StudentAttendance'
import { StudentNotes } from '@/pages/student/StudentNotes'
import { StudentNotifications } from '@/pages/student/StudentNotifications'

import { TeacherDashboard } from '@/pages/teacher/TeacherDashboard'
import { TeacherClasses } from '@/pages/teacher/TeacherClasses'
import { TeacherGrades } from '@/pages/teacher/TeacherGrades'
import { TeacherAttendance } from '@/pages/teacher/TeacherAttendance'
import { TeacherSchedule } from '@/pages/teacher/TeacherSchedule'
import { TeacherNotifications } from '@/pages/teacher/TeacherNotifications'

import { AdminDashboard } from '@/pages/admin/AdminDashboard'
import { AdminStudents } from '@/pages/admin/AdminStudents'
import { AdminTeachers } from '@/pages/admin/AdminTeachers'
import { AdminClasses } from '@/pages/admin/AdminClasses'
import { AdminSubjects } from '@/pages/admin/AdminSubjects'
import { AdminAttendance } from '@/pages/admin/AdminAttendance'
import { AdminReports } from '@/pages/admin/AdminReports'
import { AdminNotifications } from '@/pages/admin/AdminNotifications'

import { SettingsPage } from '@/pages/SettingsPage'

function DashboardRouter() {
  const user = useAuthStore((s) => s.user)
  if (!user) return null

  switch (user.role) {
    case 'student':
      return (
        <Routes>
          <Route index element={<StudentDashboard />} />
          <Route path="schedule" element={<StudentSchedule />} />
          <Route path="grades" element={<StudentGrades />} />
          <Route path="attendance" element={<StudentAttendance />} />
          <Route path="notes" element={<StudentNotes />} />
          <Route path="notifications" element={<StudentNotifications />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      )
    case 'teacher':
      return (
        <Routes>
          <Route index element={<TeacherDashboard />} />
          <Route path="classes" element={<TeacherClasses />} />
          <Route path="grades" element={<TeacherGrades />} />
          <Route path="attendance" element={<TeacherAttendance />} />
          <Route path="schedule" element={<TeacherSchedule />} />
          <Route path="notifications" element={<TeacherNotifications />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      )
    case 'admin':
      return (
        <Routes>
          <Route index element={<AdminDashboard />} />
          <Route path="students" element={<AdminStudents />} />
          <Route path="teachers" element={<AdminTeachers />} />
          <Route path="classes" element={<AdminClasses />} />
          <Route path="subjects" element={<AdminSubjects />} />
          <Route path="attendance" element={<AdminAttendance />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="notifications" element={<AdminNotifications />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      )
    default:
      return <Navigate to="/login" replace />
  }
}

export default function App() {
  const init = useAuthStore((s) => s.init)
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)

  useEffect(() => {
    init()
  }, [init])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/role-select" element={<RoleSelectPage />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route path="*" element={<DashboardRouter />} />
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
