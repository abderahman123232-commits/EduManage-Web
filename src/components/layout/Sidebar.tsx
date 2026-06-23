import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  BookOpen,
  Calendar,
  Users,
  GraduationCap,
  ClipboardList,
  Settings,
  Bell,
  BarChart3,
  Menu,
  X,
  School,
  UserCheck,
  MessageSquare,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Role } from '@/types'

interface SidebarProps {
  role: Role
  isOpen: boolean
  onToggle: () => void
}

const roleMenus: Record<Role, { label: string; icon: React.ElementType; href: string }[]> = {
  student: [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
    { label: 'Schedule', icon: Calendar, href: '/dashboard/schedule' },
    { label: 'Grades', icon: BookOpen, href: '/dashboard/grades' },
    { label: 'Attendance', icon: UserCheck, href: '/dashboard/attendance' },
    { label: 'Teacher Notes', icon: MessageSquare, href: '/dashboard/notes' },
    { label: 'Notifications', icon: Bell, href: '/dashboard/notifications' },
  ],
  teacher: [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
    { label: 'My Classes', icon: Users, href: '/dashboard/classes' },
    { label: 'Grade Management', icon: ClipboardList, href: '/dashboard/grades' },
    { label: 'Attendance', icon: UserCheck, href: '/dashboard/attendance' },
    { label: 'Schedule', icon: Calendar, href: '/dashboard/schedule' },
    { label: 'Notifications', icon: Bell, href: '/dashboard/notifications' },
  ],
  admin: [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
    { label: 'Students', icon: GraduationCap, href: '/dashboard/students' },
    { label: 'Teachers', icon: Users, href: '/dashboard/teachers' },
    { label: 'Classes', icon: School, href: '/dashboard/classes' },
    { label: 'Subjects', icon: BookOpen, href: '/dashboard/subjects' },
    { label: 'Attendance', icon: UserCheck, href: '/dashboard/attendance' },
    { label: 'Reports', icon: BarChart3, href: '/dashboard/reports' },
    { label: 'Notifications', icon: Bell, href: '/dashboard/notifications' },
  ],
}

export function Sidebar({ role, isOpen, onToggle }: SidebarProps) {
  const location = useLocation()
  const items = roleMenus[role] || []

  return (
    <>
      <button
        onClick={onToggle}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-lg bg-card border border-border shadow-sm"
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 z-30 lg:hidden"
            onClick={onToggle}
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: isOpen ? 0 : -280 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={cn(
          'fixed top-0 left-0 z-40 h-full w-64 bg-card border-r border-border flex flex-col',
          'lg:translate-x-0 lg:static lg:z-auto',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <div className="p-6 border-b border-border">
          <Link to="/dashboard" className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
              <School className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-text">EduManage</h1>
              <p className="text-xs text-text-muted capitalize">{role} Portal</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {items.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.href
            return (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => {
                  if (window.innerWidth < 1024) onToggle()
                }}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-primary-light text-primary'
                    : 'text-text-muted hover:bg-secondary hover:text-text'
                )}
              >
                <Icon className="h-4.5 w-4.5" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <Link
            to="/dashboard/settings"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-text-muted hover:bg-secondary hover:text-text transition-all"
          >
            <Settings className="h-4.5 w-4.5" />
            <span>Settings</span>
          </Link>
        </div>
      </motion.aside>
    </>
  )
}
