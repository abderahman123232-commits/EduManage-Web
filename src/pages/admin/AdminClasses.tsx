import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { School, Users, BookOpen } from 'lucide-react'

export function AdminClasses() {
  const { classes, students, teachers } = useStore()

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Class Management</h1>
        <p className="text-text-muted">School class structure overview</p>
      </div>

      <div className="grid gap-4">
        {classes.map((cls, i) => {
          const classStudents = students.filter((s) => s.className === cls.name)
          const classTeachers = teachers.filter((t) => t.assignedClasses.includes(cls.name))
          const avgPerformance = classStudents.length
            ? Math.round(classStudents.reduce((acc, s) => {
                const avg = s.grades.length ? s.grades.reduce((a, g) => a + g.total, 0) / s.grades.length : 0
                return acc + avg
              }, 0) / classStudents.length)
            : 0

          return (
            <motion.div
              key={cls.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-primary-light flex items-center justify-center">
                        <School className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-base">{cls.name}</CardTitle>
                        <p className="text-xs text-text-muted">Grade {cls.grade} • Section {cls.section}</p>
                      </div>
                    </div>
                    <Badge variant={avgPerformance >= 80 ? 'success' : avgPerformance >= 70 ? 'warning' : 'danger'}>
                      {avgPerformance}% Avg
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-3 rounded-lg bg-secondary text-center">
                      <Users className="h-5 w-5 text-primary mx-auto mb-1" />
                      <p className="text-lg font-bold text-text">{classStudents.length}</p>
                      <p className="text-xs text-text-muted">Students</p>
                    </div>
                    <div className="p-3 rounded-lg bg-secondary text-center">
                      <BookOpen className="h-5 w-5 text-info mx-auto mb-1" />
                      <p className="text-lg font-bold text-text">{classTeachers.length}</p>
                      <p className="text-xs text-text-muted">Teachers</p>
                    </div>
                    <div className="p-3 rounded-lg bg-secondary text-center">
                      <Badge variant={cls.studentCount > 0 ? 'success' : 'outline'} className="text-lg font-bold px-3 py-1">
                        {cls.studentCount}
                      </Badge>
                      <p className="text-xs text-text-muted mt-1">Capacity</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
