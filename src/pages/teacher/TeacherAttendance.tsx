import { useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { CalendarDays, Search } from 'lucide-react'
import { toast } from '@/hooks/use-toast'
import type { Attendance } from '@/types'

export function TeacherAttendance() {
  const { students, markAttendance } = useStore()
  const [search, setSearch] = useState('')
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  )

  const handleMark = (studentId: string, status: Attendance['status']) => {
    const record: Attendance = {
      date: selectedDate,
      status,
      subjectName: 'General',
    }
    markAttendance(studentId, record)
    toast({ title: 'Attendance Marked', description: `Student marked as ${status}`, variant: 'success' })
  }

  const getTodayStatus = (studentId: string): Attendance['status'] | null => {
    const student = students.find((s) => s.id === studentId)
    if (!student) return null
    const today = student.attendance.find((a) => a.date === selectedDate)
    return today?.status || null
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Attendance Management</h1>
          <p className="text-text-muted">Mark student attendance</p>
        </div>
        <div className="flex gap-3 items-center">
          <CalendarDays className="h-5 w-5 text-text-muted" />
          <Input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-44"
          />
          <div className="relative w-48">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
            <Input
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Students</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {filteredStudents.map((s, i) => {
              const todayStatus = getTodayStatus(s.id)
              return (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="flex items-center justify-between p-3 rounded-lg bg-secondary"
                >
                  <div>
                    <p className="text-sm font-medium text-text">{s.name}</p>
                    <p className="text-xs text-text-muted">{s.className}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {todayStatus ? (
                      <Badge variant={todayStatus === 'present' ? 'success' : todayStatus === 'absent' ? 'danger' : todayStatus === 'late' ? 'warning' : 'info'} className="capitalize">
                        {todayStatus}
                      </Badge>
                    ) : (
                      <>
                        <Button size="sm" variant="success" onClick={() => handleMark(s.id, 'present')}>
                          Present
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => handleMark(s.id, 'late')}>
                          Late
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => handleMark(s.id, 'absent')}>
                          Absent
                        </Button>
                      </>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
