import { motion } from 'framer-motion'
import { Users, GraduationCap, CalendarCheck, BarChart3 } from 'lucide-react'
import { useStore } from '@/store/useStore'
import { StatCard } from '@/components/ui/StatCard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function AdminDashboard() {
  const { students, teachers, adminData } = useStore()

  const totalStudents = adminData.totalStudents
  const totalTeachers = adminData.totalTeachers
  const performance = adminData.academicPerformance

  const presentCount = students.reduce(
    (acc, s) => acc + s.attendance.filter((a) => a.status === 'present').length,
    0
  )
  const totalAttendance = students.reduce((acc, s) => acc + s.attendance.length, 0)
  const realAttendanceRate = totalAttendance ? Math.round((presentCount / totalAttendance) * 100) : 0

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Admin Dashboard</h1>
        <p className="text-text-muted">Full school overview and control panel</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Students" value={totalStudents} icon={<GraduationCap className="h-6 w-6" />} color="primary" trend="up" />
        <StatCard title="Total Teachers" value={totalTeachers} icon={<Users className="h-6 w-6" />} color="info" />
        <StatCard title="Attendance Rate" value={`${realAttendanceRate}%`} icon={<CalendarCheck className="h-6 w-6" />} color="success" trend="up" />
        <StatCard title="Performance" value={`${performance}%`} icon={<BarChart3 className="h-6 w-6" />} color="warning" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Students</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {students.slice(0, 5).map((s, i) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center justify-between p-3 rounded-lg bg-secondary"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-primary-light flex items-center justify-center">
                      <GraduationCap className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text">{s.name}</p>
                      <p className="text-xs text-text-muted">{s.className}</p>
                    </div>
                  </div>
                  <Badge variant={s.grades.length ? (s.grades.reduce((a, g) => a + g.total, 0) / s.grades.length >= 80 ? 'success' : 'warning') : 'outline'}>
                    {s.grades.length ? `${Math.round(s.grades.reduce((a, g) => a + g.total, 0) / s.grades.length)}%` : 'N/A'}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Teachers Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {teachers.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center justify-between p-3 rounded-lg bg-secondary"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-info/20 flex items-center justify-center">
                      <Users className="h-4 w-4 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text">{t.name}</p>
                      <p className="text-xs text-text-muted">{t.subjects.map((s) => s.name).join(', ')}</p>
                    </div>
                  </div>
                  <Badge variant="outline">{t.assignedClasses.length} Classes</Badge>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )
}
