import { motion } from 'framer-motion'
import { useAuthStore } from '@/store/authStore'
import { useStore } from '@/store/useStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar } from 'lucide-react'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

export function StudentSchedule() {
  const user = useAuthStore((s) => s.user)
  const { students } = useStore()
  const student = students.find((s) => s.userId === user?.id)

  if (!student) return <p className="text-text-muted">No data found.</p>

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Class Schedule</h1>
        <p className="text-text-muted">Weekly timetable</p>
      </div>

      <div className="grid gap-4">
        {days.map((day, dayIndex) => {
          const daySubjects = student.subjects.filter((_, idx) => idx % 5 === dayIndex)
          return (
            <motion.div
              key={day}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: dayIndex * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    <CardTitle>{day}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  {daySubjects.length > 0 ? (
                    <div className="space-y-2">
                      {daySubjects.map((s) => (
                        <div key={s.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                          <div>
                            <p className="text-sm font-medium text-text">{s.name}</p>
                            <p className="text-xs text-text-muted">{s.teacherName}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{s.schedule[0]?.room || 'Room 101'}</Badge>
                            <span className="text-xs text-text-muted">
                              {s.schedule[0]?.startTime || '8:00'} - {s.schedule[0]?.endTime || '9:00'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-text-muted">No classes scheduled</p>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
