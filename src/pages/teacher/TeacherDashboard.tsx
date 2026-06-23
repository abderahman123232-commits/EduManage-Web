import { motion } from 'framer-motion'
import { Users, BookOpen, ClipboardList, BarChart3 } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { useStore } from '@/store/useStore'
import { StatCard } from '@/components/ui/StatCard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function TeacherDashboard() {
  const user = useAuthStore((s) => s.user)
  const { teachers, students } = useStore()
  const teacher = teachers.find((t) => t.userId === user?.id)

  if (!teacher) return <p className="text-text-muted">No data found.</p>

  const totalStudents = students.length
  const totalGrades = students.reduce((acc, s) => acc + s.grades.length, 0)
  const avgPerformance = students.length
    ? Math.round(students.reduce((acc, s) => {
        const avg = s.grades.length ? s.grades.reduce((a, g) => a + g.total, 0) / s.grades.length : 0
        return acc + avg
      }, 0) / students.length)
    : 0

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Welcome, {teacher.name}</h1>
        <p className="text-text-muted">Teacher Dashboard • {teacher.subjects.map((s) => s.name).join(', ')}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="My Subjects" value={teacher.subjects.length} icon={<BookOpen className="h-6 w-6" />} color="primary" />
        <StatCard title="Total Students" value={totalStudents} icon={<Users className="h-6 w-6" />} color="info" />
        <StatCard title="Grades Recorded" value={totalGrades} icon={<ClipboardList className="h-6 w-6" />} color="success" />
        <StatCard title="Avg Performance" value={`${avgPerformance}%`} icon={<BarChart3 className="h-6 w-6" />} color="warning" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>My Subjects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {teacher.subjects.map((s, i) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between p-3 rounded-lg bg-secondary"
                >
                  <div>
                    <p className="text-sm font-medium text-text">{s.name}</p>
                    <p className="text-xs text-text-muted">{s.code} • {s.credits} Credits</p>
                  </div>
                  <Badge variant="outline">{s.schedule.length} sessions</Badge>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Assigned Classes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {teacher.assignedClasses.map((cls, i) => (
                <motion.div
                  key={cls}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between p-3 rounded-lg bg-secondary"
                >
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-text">{cls}</span>
                  </div>
                  <Badge variant="info">{students.filter((s) => s.className === cls).length} Students</Badge>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )
}
