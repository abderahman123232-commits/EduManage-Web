import { useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Search, Users, BookOpen } from 'lucide-react'
export function AdminTeachers() {
  const { teachers } = useStore()
  const [search, setSearch] = useState('')
  const [expandedTeacher, setExpandedTeacher] = useState<string | null>(null)

  const filtered = teachers.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Teacher Management</h1>
          <p className="text-text-muted">Manage teachers and subject assignments</p>
        </div>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
          <Input placeholder="Search teachers..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
      </div>

      <div className="grid gap-4">
        {filtered.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-info/20 flex items-center justify-center">
                      <Users className="h-5 w-5 text-blue-500" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{t.name}</CardTitle>
                      <p className="text-xs text-text-muted">{t.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="info">{t.subjects.length} Subjects</Badge>
                    <Button variant="outline" size="sm" onClick={() => setExpandedTeacher(expandedTeacher === t.id ? null : t.id)}>
                      {expandedTeacher === t.id ? 'Hide Details' : 'View Details'}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              {expandedTeacher === t.id && (
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-text mb-2">Assigned Subjects</p>
                      <div className="space-y-2">
                        {t.subjects.map((s) => (
                          <div key={s.id} className="flex items-center justify-between p-2 rounded bg-secondary">
                            <div className="flex items-center gap-2">
                              <BookOpen className="h-4 w-4 text-primary" />
                              <span className="text-sm">{s.name}</span>
                            </div>
                            <Badge variant="outline">{s.code}</Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text mb-2">Assigned Classes</p>
                      <div className="flex flex-wrap gap-2">
                        {t.assignedClasses.map((cls) => (
                          <Badge key={cls} variant="info">{cls}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
