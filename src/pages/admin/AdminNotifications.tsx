import { useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Info, AlertTriangle, CheckCircle, XCircle, Plus } from 'lucide-react'
import { toast } from '@/hooks/use-toast'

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

export function AdminNotifications() {
  const { adminData } = useStore()
  const [showAdd, setShowAdd] = useState(false)
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')

  const handleAdd = () => {
    if (!title || !message) {
      toast({ title: 'Error', description: 'Please fill in all fields.', variant: 'destructive' })
      return
    }
    toast({ title: 'Announcement Sent', description: 'Notification broadcast to all users.', variant: 'success' })
    setShowAdd(false)
    setTitle('')
    setMessage('')
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Notifications</h1>
          <p className="text-text-muted">School announcements and alerts</p>
        </div>
        <Button onClick={() => setShowAdd(true)}>
          <Plus className="h-4 w-4 mr-2" /> New Announcement
        </Button>
      </div>

      <div className="grid gap-3">
        {adminData.notifications.map((n, i) => {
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
                  <p className="text-xs text-text-muted mt-2">{new Date(n.date).toLocaleDateString()}</p>
                </CardHeader>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New Announcement</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Title</label>
              <Input
                placeholder="Announcement title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Message</label>
              <textarea
                className="flex w-full rounded-lg border border-border bg-card px-3 py-2 text-sm min-h-[100px] resize-y"
                placeholder="Write your announcement..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAdd(false)}>Cancel</Button>
            <Button onClick={handleAdd}>Send Announcement</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}
