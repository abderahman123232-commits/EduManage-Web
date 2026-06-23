import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuthStore } from '@/store/authStore'
import { useStore } from '@/store/useStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Search, User, BookOpen } from 'lucide-react'
import { toast } from '@/hooks/use-toast'

export function TeacherClasses() {
  const user = useAuthStore((s) => s.user)
  const { students, teachers, updateGrade } = useStore()
  const teacher = teachers.find((t) => t.userId === user?.id)
  const [search, setSearch] = useState('')
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null)
  const [editGrade, setEditGrade] = useState<{ subjectId: string; assignments: number; midterm: number; final: number } | null>(null)

  if (!teacher) return <p className="text-text-muted">No data found.</p>

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  )

  const handleSaveGrade = () => {
    if (!selectedStudent || !editGrade) return
    const total = Math.round(editGrade.assignments * 0.3 + editGrade.midterm * 0.3 + editGrade.final * 0.4)
    updateGrade(selectedStudent, editGrade.subjectId, {
      assignments: editGrade.assignments,
      midterm: editGrade.midterm,
      final: editGrade.final,
      total,
    })
    toast({ title: 'Grade Updated', description: 'Student grade has been updated successfully.', variant: 'success' })
    setEditGrade(null)
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">My Classes</h1>
          <p className="text-text-muted">Manage students and grades</p>
        </div>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
          <Input
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="grid gap-4">
        {filteredStudents.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary-light flex items-center justify-center">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{s.name}</CardTitle>
                      <p className="text-xs text-text-muted">{s.className} • {s.grades.length} subjects</p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedStudent(selectedStudent === s.id ? null : s.id)}
                  >
                    {selectedStudent === s.id ? 'Hide Grades' : 'View Grades'}
                  </Button>
                </div>
              </CardHeader>
              {selectedStudent === s.id && (
                <CardContent>
                  <div className="space-y-2">
                    {s.grades.map((g) => (
                      <div key={g.subjectId} className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                        <div className="flex items-center gap-2">
                          <BookOpen className="h-4 w-4 text-primary" />
                          <span className="text-sm font-medium">{g.subjectName}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-bold">{g.total}%</span>
                          <Badge variant={g.total >= 80 ? 'success' : g.total >= 70 ? 'warning' : 'danger'}>{g.grade}</Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setEditGrade({ subjectId: g.subjectId, assignments: g.assignments, midterm: g.midterm, final: g.final })}
                          >
                            Edit
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              )}
            </Card>
          </motion.div>
        ))}
      </div>

      <Dialog open={!!editGrade} onOpenChange={() => setEditGrade(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Grade</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Assignments (30%)</label>
              <Input
                type="number"
                value={editGrade?.assignments || 0}
                onChange={(e) => setEditGrade((prev) => prev ? { ...prev, assignments: Number(e.target.value) } : null)}
                min={0}
                max={100}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Midterm (30%)</label>
              <Input
                type="number"
                value={editGrade?.midterm || 0}
                onChange={(e) => setEditGrade((prev) => prev ? { ...prev, midterm: Number(e.target.value) } : null)}
                min={0}
                max={100}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Final (40%)</label>
              <Input
                type="number"
                value={editGrade?.final || 0}
                onChange={(e) => setEditGrade((prev) => prev ? { ...prev, final: Number(e.target.value) } : null)}
                min={0}
                max={100}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditGrade(null)}>Cancel</Button>
            <Button onClick={handleSaveGrade}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}
