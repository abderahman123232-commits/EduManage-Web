import { motion } from 'framer-motion'
import { useAuthStore } from '@/store/authStore'
import { useStore } from '@/store/useStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { BookOpen } from 'lucide-react'

export function StudentGrades() {
  const user = useAuthStore((s) => s.user)
  const { students } = useStore()
  const student = students.find((s) => s.userId === user?.id)

  if (!student) return <p className="text-text-muted">No data found.</p>

  const average = Math.round(student.grades.reduce((acc, g) => acc + g.total, 0) / student.grades.length)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">My Grades</h1>
          <p className="text-text-muted">Academic performance overview</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-text-muted">Overall Average</p>
          <p className="text-3xl font-bold text-primary">{average}%</p>
        </div>
      </div>

      <div className="grid gap-4">
        {student.grades.map((g, i) => (
          <motion.div
            key={g.subjectId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                    <CardTitle>{g.subjectName}</CardTitle>
                  </div>
                  <Badge variant={g.total >= 80 ? 'success' : g.total >= 70 ? 'warning' : 'danger'} className="text-sm px-3 py-1">
                    {g.grade} • {g.total}%
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-3 rounded-lg bg-secondary text-center">
                    <p className="text-xs text-text-muted">Assignments</p>
                    <p className="text-lg font-bold text-text">{g.assignments}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-secondary text-center">
                    <p className="text-xs text-text-muted">Midterm</p>
                    <p className="text-lg font-bold text-text">{g.midterm}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-secondary text-center">
                    <p className="text-xs text-text-muted">Final</p>
                    <p className="text-lg font-bold text-text">{g.final}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-text-muted">Progress</span>
                    <span className="font-medium">{g.total}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-secondary overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${g.total}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className={`h-full rounded-full ${
                        g.total >= 80 ? 'bg-success' : g.total >= 70 ? 'bg-warning' : 'bg-danger'
                      }`}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
