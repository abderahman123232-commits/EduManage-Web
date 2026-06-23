import { useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Search, Plus, GraduationCap, Trash2 } from 'lucide-react'
import { toast, type ToastVariant } from '@/hooks/use-toast'

export function AdminStudents() {
  const { students, classes, removeStudent } = useStore()
  const [search, setSearch] = useState('')
  const [_selectedStudent, _setSelectedStudent] = useState<string | null>(null)
  const [showAdd, setShowAdd] = useState(false)

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  )

  const handleDelete = (id: string, name: string) => {
    removeStudent(id)
    toast({ title: 'Student Removed', description: `${name} has been removed.`, variant: 'warning' })
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Student Management</h1>
          <p className="text-text-muted">Manage all students ({students.length} total)</p>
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
          <Button onClick={() => setShowAdd(true)}>
            <Plus className="h-4 w-4 mr-2" /> Add Student
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Students</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {filteredStudents.map((s, i) => {
              const avg = s.grades.length
                ? Math.round(s.grades.reduce((a, g) => a + g.total, 0) / s.grades.length)
                : 0
              return (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.02 }}
                  className="flex items-center justify-between p-3 rounded-lg bg-secondary hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div className="h-9 w-9 rounded-full bg-primary-light flex items-center justify-center">
                      <GraduationCap className="h-4.5 w-4.5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text">{s.name}</p>
                      <p className="text-xs text-text-muted">{s.className} • {s.grades.length} Subjects</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={avg >= 80 ? 'success' : avg >= 70 ? 'warning' : 'danger'}>{avg}%</Badge>
                    <Badge variant="outline">{s.attendance.filter((a) => a.status === 'present').length} Present</Badge>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(s.id, s.name)}
                      className="text-text-muted hover:text-danger"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </motion.div>
              )
            })}
          </div>
          {filteredStudents.length === 0 && (
            <p className="text-center text-text-muted py-8">No students found.</p>
          )}
        </CardContent>
      </Card>

      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Student</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Student Name</label>
              <Input placeholder="Enter student name" />
            </div>
            <div>
              <label className="text-sm font-medium">Email</label>
              <Input type="email" placeholder="student@edumanage.sch" />
            </div>
            <div>
              <label className="text-sm font-medium">Class</label>
              <select className="flex h-10 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm">
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAdd(false)}>Cancel</Button>
            <Button onClick={() => {       toast({ title: 'Feature Demo', description: 'Student addition is simulated.', variant: 'info' as ToastVariant }); setShowAdd(false) }}>Add Student</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}
