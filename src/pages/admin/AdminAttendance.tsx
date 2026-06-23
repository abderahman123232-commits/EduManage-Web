import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CalendarCheck, CalendarX, Clock, AlertCircle, Users } from 'lucide-react'

export function AdminAttendance() {
  const { students } = useStore()

  const presentCount = students.reduce((acc, s) => acc + s.attendance.filter((a) => a.status === 'present').length, 0)
  const absentCount = students.reduce((acc, s) => acc + s.attendance.filter((a) => a.status === 'absent').length, 0)
  const lateCount = students.reduce((acc, s) => acc + s.attendance.filter((a) => a.status === 'late').length, 0)
  const excusedCount = students.reduce((acc, s) => acc + s.attendance.filter((a) => a.status === 'excused').length, 0)
  const total = presentCount + absentCount + lateCount + excusedCount
  const rate = total ? Math.round((presentCount / total) * 100) : 0

  const studentAttendanceRates = students.map((s) => {
    const p = s.attendance.filter((a) => a.status === 'present').length
    const t = s.attendance.length
    return { name: s.name, rate: t ? Math.round((p / t) * 100) : 0, id: s.id }
  }).sort((a, b) => a.rate - b.rate)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Attendance Reports</h1>
        <p className="text-text-muted">School-wide attendance analytics</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <CalendarCheck className="h-6 w-6 text-success mx-auto mb-2" />
            <p className="text-2xl font-bold text-success">{presentCount}</p>
            <p className="text-xs text-text-muted">Present</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <CalendarX className="h-6 w-6 text-danger mx-auto mb-2" />
            <p className="text-2xl font-bold text-danger">{absentCount}</p>
            <p className="text-xs text-text-muted">Absent</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Clock className="h-6 w-6 text-warning mx-auto mb-2" />
            <p className="text-2xl font-bold text-warning">{lateCount}</p>
            <p className="text-xs text-text-muted">Late</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <AlertCircle className="h-6 w-6 text-blue-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-blue-500">{excusedCount}</p>
            <p className="text-xs text-text-muted">Excused</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Overall Attendance Rate</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1">
              <div className="h-4 rounded-full bg-secondary overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${rate}%` }}
                  transition={{ duration: 1.5 }}
                  className="h-full rounded-full bg-success"
                />
              </div>
            </div>
            <span className="text-2xl font-bold text-success">{rate}%</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Student Attendance Ranking</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {studentAttendanceRates.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className="flex items-center justify-between p-3 rounded-lg bg-secondary"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium text-text-muted w-6">{i + 1}.</span>
                  <Users className="h-4 w-4 text-text-muted" />
                  <span className="text-sm font-medium text-text">{s.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-32 h-2 rounded-full bg-gray-200 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${s.rate}%` }}
                      transition={{ duration: 1, delay: i * 0.05 }}
                      className={`h-full rounded-full ${
                        s.rate >= 90 ? 'bg-success' : s.rate >= 75 ? 'bg-warning' : 'bg-danger'
                      }`}
                    />
                  </div>
                  <Badge variant={s.rate >= 90 ? 'success' : s.rate >= 75 ? 'warning' : 'danger'}>
                    {s.rate}%
                  </Badge>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
