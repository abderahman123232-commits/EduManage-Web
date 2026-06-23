import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { BookOpen, GraduationCap } from 'lucide-react'

export function AdminSubjects() {
  const { subjects, students } = useStore()

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Subject Management</h1>
        <p className="text-text-muted">Academic subjects overview</p>
      </div>

      <div className="grid gap-4">
        {subjects.map((subj, i) => {
          const teacherName = subj.teacherName || 'Unassigned'
          const enrolledStudents = students.filter((s) =>
            s.subjects.some((sb) => sb.id === subj.id)
          )
          const avgGrade = enrolledStudents.length
            ? Math.round(
                enrolledStudents.reduce((acc, s) => {
                  const g = s.grades.find((gr) => gr.subjectId === subj.id)
                  return acc + (g?.total || 0)
                }, 0) / enrolledStudents.length
              )
            : 0

          return (
            <motion.div
              key={subj.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-primary-light flex items-center justify-center">
                        <BookOpen className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-base">{subj.name}</CardTitle>
                        <p className="text-xs text-text-muted">{subj.code} • {subj.credits} Credits</p>
                      </div>
                    </div>
                    <Badge variant={avgGrade >= 80 ? 'success' : avgGrade >= 70 ? 'warning' : 'danger'}>
                      {avgGrade}% Avg Grade
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 text-text-muted" />
                      <span className="text-sm text-text-muted">Teacher: <span className="font-medium text-text">{teacherName}</span></span>
                    </div>
                    <Badge variant="info">{enrolledStudents.length} Enrolled</Badge>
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
