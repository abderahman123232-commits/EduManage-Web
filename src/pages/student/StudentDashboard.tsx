import { motion } from 'framer-motion'
import { BookOpen, CalendarDays, Clock, Award, TrendingUp } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { useStore } from '@/store/useStore'
import { StatCard } from '@/components/ui/StatCard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function StudentDashboard() {
  const user = useAuthStore((s) => s.user)
  const { students } = useStore()
  const student = students.find((s) => s.userId === user?.id)

  if (!student) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-text-muted">Student data not found.</p>
      </div>
    )
  }

  const totalGrades = student.grades.length
  const average = student.grades.length
    ? Math.round(student.grades.reduce((acc, g) => acc + g.total, 0) / student.grades.length)
    : 0
  const presentCount = student.attendance.filter((a) => a.status === 'present').length
  const attendanceRate = student.attendance.length
    ? Math.round((presentCount / student.attendance.length) * 100)
    : 0

  const todaySchedule = student.subjects.slice(0, 4).map((s, i) => ({
    ...s,
    time: `${8 + i}:00 - ${9 + i}:00`,
  }))

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Welcome back, {student.name}!</h1>
        <p className="text-text-muted">{student.className} • Student Dashboard</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Enrolled Subjects"
          value={totalGrades}
          icon={<BookOpen className="h-6 w-6" />}
          color="primary"
        />
        <StatCard
          title="Average Grade"
          value={`${average}%`}
          icon={<Award className="h-6 w-6" />}
          color="success"
          trend="up"
        />
        <StatCard
          title="Attendance Rate"
          value={`${attendanceRate}%`}
          icon={<CalendarDays className="h-6 w-6" />}
          color="warning"
        />
        <StatCard
          title="Teacher Notes"
          value={student.teacherNotes.length}
          icon={<TrendingUp className="h-6 w-6" />}
          color="info"
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Today's Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todaySchedule.map((s, i) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between p-3 rounded-lg bg-secondary"
                >
                  <div>
                    <p className="text-sm font-medium text-text">{s.name}</p>
                    <p className="text-xs text-text-muted">{s.teacherName}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-text">{s.time}</p>
                    <Badge variant="outline">{s.schedule[0]?.room || 'Room 101'}</Badge>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" />
              Recent Grades
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {student.grades.slice(0, 4).map((g, i) => (
                <motion.div
                  key={g.subjectId}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between p-3 rounded-lg bg-secondary"
                >
                  <div>
                    <p className="text-sm font-medium text-text">{g.subjectName}</p>
                    <p className="text-xs text-text-muted">{g.semester}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-text">{g.total}%</span>
                    <Badge variant={g.total >= 80 ? 'success' : g.total >= 70 ? 'warning' : 'danger'}>
                      {g.grade}
                    </Badge>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )
}
