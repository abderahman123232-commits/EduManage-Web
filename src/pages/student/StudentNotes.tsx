import { motion } from 'framer-motion'
import { useAuthStore } from '@/store/authStore'
import { useStore } from '@/store/useStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MessageSquare, BookOpen } from 'lucide-react'

export function StudentNotes() {
  const user = useAuthStore((s) => s.user)
  const { students } = useStore()
  const student = students.find((s) => s.userId === user?.id)

  if (!student) return <p className="text-text-muted">No data found.</p>

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Teacher Notes</h1>
        <p className="text-text-muted">Feedback and remarks from your teachers</p>
      </div>

      <div className="grid gap-4">
        {student.teacherNotes.length === 0 ? (
          <Card>
            <CardContent className="p-6 text-center">
              <MessageSquare className="h-12 w-12 text-text-muted mx-auto mb-3" />
              <p className="text-text-muted">No notes from teachers yet.</p>
            </CardContent>
          </Card>
        ) : (
          student.teacherNotes.map((note, i) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5 text-primary" />
                      <CardTitle>{note.subjectName}</CardTitle>
                    </div>
                    <Badge variant="outline">{new Date(note.date).toLocaleDateString()}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-text leading-relaxed">{note.content}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  )
}
