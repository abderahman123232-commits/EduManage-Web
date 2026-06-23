import { motion } from 'framer-motion'
import { useAuthStore } from '@/store/authStore'
import { useStore } from '@/store/useStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Bell, Info, AlertTriangle, CheckCircle, XCircle } from 'lucide-react'

const typeIcons: Record<string, React.ElementType> = {
  info: Info,
  warning: AlertTriangle,
  success: CheckCircle,
  error: XCircle,
}

const typeColors: Record<string, 'info' | 'warning' | 'success' | 'danger'> = {
  info: 'info',
  warning: 'warning',
  success: 'success',
  error: 'danger',
}

export function StudentNotifications() {
  const user = useAuthStore((s) => s.user)
  const { students } = useStore()
  const student = students.find((s) => s.userId === user?.id)

  if (!student) return <p className="text-text-muted">No data found.</p>

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Notifications</h1>
        <p className="text-text-muted">Stay updated with school announcements</p>
      </div>

      <div className="grid gap-3">
        {student.notifications.length === 0 ? (
          <Card>
            <CardContent className="p-6 text-center">
              <Bell className="h-12 w-12 text-text-muted mx-auto mb-3" />
              <p className="text-text-muted">No notifications yet.</p>
            </CardContent>
          </Card>
        ) : (
          student.notifications.map((n, i) => {
            const Icon = typeIcons[n.type]
            return (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className={!n.read ? 'border-primary/30 bg-primary-light/20' : ''}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <Icon className={`h-5 w-5 mt-0.5 ${
                          n.type === 'info' ? 'text-blue-500' : n.type === 'warning' ? 'text-warning' : n.type === 'success' ? 'text-success' : 'text-danger'
                        }`} />
                        <div>
                          <CardTitle className="text-base">{n.title}</CardTitle>
                          <p className="text-sm text-text-muted mt-1">{n.message}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {!n.read && <Badge variant="default">New</Badge>}
                        <Badge variant={typeColors[n.type]} className="capitalize text-[10px]">{n.type}</Badge>
                      </div>
                    </div>
                    <p className="text-xs text-text-muted mt-2">{new Date(n.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                  </CardHeader>
                </Card>
              </motion.div>
            )
          })
        )}
      </div>
    </motion.div>
  )
}
