import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuthStore } from '@/store/authStore'
import { useStore } from '@/store/useStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search, BookOpen } from 'lucide-react'
import { toast } from '@/hooks/use-toast'

export function TeacherGrades() {
  const user = useAuthStore((s) => s.user)
  const { students, teachers, updateGrade } = useStore()
  const teacher = teachers.find((t) => t.userId === user?.id)

  const [search, setSearch] = useState('')
  const [selectedSubject, setSelectedSubject] = useState<string>('all')
  const [_editingGrade, _setEditingGrade] = useState<{ studentId: string; subjectId: string; field: string; value: number } | null>(null)

  if (!teacher) return <p className="text-text-muted">No data found.</p>

  const teacherSubjectIds = teacher.subjects.map((s) => s.id)
  const filteredStudents = students
    .filter((s) => s.name.toLowerCase().includes(search.toLowerCase()))
    .map((s) => ({
      ...s,
      grades: s.grades.filter((g) => teacherSubjectIds.includes(g.subjectId)),
    }))
    .filter((s) => s.grades.length > 0)

  const handleGradeChange = (studentId: string, subjectId: string, field: string, value: number) => {
    const student = students.find((s) => s.id === studentId)
    if (!student) return
    const grade = student.grades.find((g) => g.subjectId === subjectId)
    if (!grade) return

    const updates = {
      subjectId: grade.subjectId,
      subjectName: grade.subjectName,
      assignments: grade.assignments,
      midterm: grade.midterm,
      final: grade.final,
      total: grade.total,
      grade: grade.grade,
      semester: grade.semester,
    }
    if (field === 'assignments') updates.assignments = value
    else if (field === 'midterm') updates.midterm = value
    else if (field === 'final') updates.final = value
    updates.total = Math.round(updates.assignments * 0.3 + updates.midterm * 0.3 + updates.final * 0.4)

    updateGrade(studentId, subjectId, updates)
    toast({ title: 'Grade Updated', variant: 'success', description: `${student.name}'s grade updated.` })
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Grade Management</h1>
          <p className="text-text-muted">Add and edit student grades</p>
        </div>
        <div className="flex gap-3">
          <div className="relative w-48">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
            <Input
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedSubject} onValueChange={setSelectedSubject}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Subject" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Subjects</SelectItem>
              {teacher.subjects.map((s) => (
                <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Student Grades</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 font-medium text-text-muted">Student</th>
                  <th className="text-left p-3 font-medium text-text-muted">Subject</th>
                  <th className="text-center p-3 font-medium text-text-muted">Assignments (30%)</th>
                  <th className="text-center p-3 font-medium text-text-muted">Midterm (30%)</th>
                  <th className="text-center p-3 font-medium text-text-muted">Final (40%)</th>
                  <th className="text-center p-3 font-medium text-text-muted">Total</th>
                  <th className="text-center p-3 font-medium text-text-muted">Grade</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((s) =>
                  s.grades
                    .filter((g) => selectedSubject === 'all' || g.subjectId === selectedSubject)
                    .map((g) => (
                      <motion.tr
                        key={`${s.id}-${g.subjectId}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="border-b border-border hover:bg-secondary/50 transition-colors"
                      >
                        <td className="p-3 font-medium text-text">{s.name}</td>
                        <td className="p-3 text-text-muted">
                          <div className="flex items-center gap-2">
                            <BookOpen className="h-4 w-4 text-primary" />
                            {g.subjectName}
                          </div>
                        </td>
                        {(['assignments', 'midterm', 'final'] as const).map((field) => (
                          <td key={field} className="p-3 text-center">
                            <Input
                              type="number"
                              value={g[field]}
                              onChange={(e) => {
                                const val = Number(e.target.value)
                                if (val >= 0 && val <= 100) {
                                  handleGradeChange(s.id, g.subjectId, field, val)
                                }
                              }}
                              className="w-20 h-8 text-center mx-auto text-sm"
                              min={0}
                              max={100}
                            />
                          </td>
                        ))}
                        <td className="p-3 text-center font-bold text-text">{g.total}</td>
                        <td className="p-3 text-center">
                          <Badge variant={g.total >= 80 ? 'success' : g.total >= 70 ? 'warning' : 'danger'}>
                            {g.grade}
                          </Badge>
                        </td>
                      </motion.tr>
                    ))
                )}
              </tbody>
            </table>
            {filteredStudents.length === 0 && (
              <p className="text-center text-text-muted py-8">No students found.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
