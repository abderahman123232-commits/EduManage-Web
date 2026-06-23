import { motion } from 'framer-motion'
import { useAuthStore } from '@/store/authStore'
import { useStore } from '@/store/useStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar } from 'lucide-react'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

export function TeacherSchedule() {
  const user = useAuthStore((s) => s.user)
  const { teachers } = useStore()
  const teacher = teachers.find((t) => t.userId === user?.id)

  if (!teacher) return <p className="text-text-muted">No data found.</p>

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">My Schedule</h1>
        <p className="text-text-muted">Weekly teaching timetable</p>
      </div>

      <div className="grid gap-4">
        {days.map((day, dayIndex) => (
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
                {teacher.subjects.length > 0 ? (
                  <div className="space-y-2">
                      {teacher.subjects.map((s) => (
                      <div key={s.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                        <div>
                          <p className="text-sm font-medium text-text">{s.name}</p>
                          <p className="text-xs text-text-muted">{s.code}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{s.schedule[dayIndex]?.room || 'Room 101'}</Badge>
                          <span className="text-xs text-text-muted">
                            {s.schedule[dayIndex]?.startTime || '8:00'} - {s.schedule[dayIndex]?.endTime || '9:00'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-text-muted">No classes today</p>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
