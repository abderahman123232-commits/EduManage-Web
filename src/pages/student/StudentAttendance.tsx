import { motion } from 'framer-motion'
import { useAuthStore } from '@/store/authStore'
import { useStore } from '@/store/useStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CalendarCheck, CalendarX, Clock, AlertCircle } from 'lucide-react'

const statusColors: Record<string, 'success' | 'danger' | 'warning' | 'info'> = {
  present: 'success',
  absent: 'danger',
  late: 'warning',
  excused: 'info',
}

const statusIcons: Record<string, React.ElementType> = {
  present: CalendarCheck,
  absent: CalendarX,
  late: Clock,
  excused: AlertCircle,
}

export function StudentAttendance() {
  const user = useAuthStore((s) => s.user)
  const { students } = useStore()
  const student = students.find((s) => s.userId === user?.id)

  if (!student) return <p className="text-text-muted">No data found.</p>

  const presentCount = student.attendance.filter((a) => a.status === 'present').length
  const absentCount = student.attendance.filter((a) => a.status === 'absent').length
  const lateCount = student.attendance.filter((a) => a.status === 'late').length
  const rate = student.attendance.length ? Math.round((presentCount / student.attendance.length) * 100) : 0

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Attendance</h1>
        <p className="text-text-muted">Your attendance records</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-success">{presentCount}</p>
            <p className="text-xs text-text-muted">Present</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-danger">{absentCount}</p>
            <p className="text-xs text-text-muted">Absent</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-warning">{lateCount}</p>
            <p className="text-xs text-text-muted">Late</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-primary">{rate}%</p>
            <p className="text-xs text-text-muted">Rate</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Attendance History (Last 30 days)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {student.attendance.slice(0, 20).map((a, i) => {
              const Icon = statusIcons[a.status]
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="flex items-center justify-between p-3 rounded-lg bg-secondary"
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`h-4 w-4 ${
                      a.status === 'present' ? 'text-success' : a.status === 'absent' ? 'text-danger' : a.status === 'late' ? 'text-warning' : 'text-blue-500'
                    }`} />
                    <div>
                      <p className="text-sm font-medium text-text">{a.subjectName || 'General'}</p>
                      <p className="text-xs text-text-muted">{new Date(a.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                    </div>
                  </div>
                  <Badge variant={statusColors[a.status]} className="capitalize">{a.status}</Badge>
                </motion.div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
