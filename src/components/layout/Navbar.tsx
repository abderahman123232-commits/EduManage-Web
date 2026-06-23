import { useAuthStore } from '@/store/authStore'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Bell, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'
import { useStore } from '@/store/useStore'

export function Navbar() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()
  const { students, teachers, adminData } = useStore()

  let notifications: { read: boolean }[] = []
  if (user) {
    if (user.role === 'student') {
      const s = students.find((st) => st.userId === user.id)
      if (s) notifications = s.notifications
    } else if (user.role === 'teacher') {
      const t = teachers.find((te) => te.userId === user.id)
      if (t) notifications = t.notifications
    } else {
      notifications = adminData.notifications
    }
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const initials = user?.name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()

  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between px-4 lg:px-8">
      <div className="flex-1" />
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="relative" onClick={() => navigate('/dashboard/notifications')}>
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-danger text-white text-[10px] font-bold flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </Button>
        <div className="flex items-center gap-3 pl-3 border-l border-border">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-text">{user?.name}</p>
            <p className="text-xs text-text-muted capitalize">{user?.role}</p>
          </div>
          <Avatar className="h-9 w-9">
            <AvatarFallback className="bg-primary-light text-primary text-sm font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <Button variant="ghost" size="icon" onClick={handleLogout} className="text-text-muted hover:text-danger">
            <LogOut className="h-4.5 w-4.5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
