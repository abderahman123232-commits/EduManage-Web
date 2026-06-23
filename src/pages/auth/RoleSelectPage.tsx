import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { GraduationCap, Users, ShieldCheck, School } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuthStore } from '@/store/authStore'
import type { Role } from '@/types'

const roles: { role: Role; icon: React.ElementType; title: string; description: string }[] = [
  {
    role: 'student',
    icon: GraduationCap,
    title: 'Student',
    description: 'View grades, schedule, attendance, and teacher notes.',
  },
  {
    role: 'teacher',
    icon: Users,
    title: 'Teacher',
    description: 'Manage classes, grades, attendance, and student progress.',
  },
  {
    role: 'admin',
    icon: ShieldCheck,
    title: 'Administrator',
    description: 'Full system control, reports, and user management.',
  },
]

export function RoleSelectPage() {
  const navigate = useNavigate()
  const selectRole = useAuthStore((state) => state.selectRole)

  const handleSelect = (role: Role) => {
    selectRole(role)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-light via-white to-blue-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl"
      >
        <div className="text-center mb-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="h-16 w-16 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-4 shadow-lg"
          >
            <School className="h-8 w-8 text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold text-text">Welcome to EduManage</h1>
          <p className="text-text-muted mt-2">Select your role to continue</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {roles.map(({ role, icon: Icon, title, description }, i) => (
            <motion.div
              key={role}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
            >
              <Card
                className="cursor-pointer hover:shadow-lg hover:border-primary transition-all duration-300 group border-2 border-transparent"
                onClick={() => handleSelect(role)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && handleSelect(role)}
              >
                <CardHeader>
                  <div className="h-12 w-12 rounded-xl bg-primary-light group-hover:bg-primary flex items-center justify-center transition-colors mb-3">
                    <Icon className="h-6 w-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <CardTitle className="capitalize">{title}</CardTitle>
                  <CardDescription>{description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <span className="text-sm font-medium text-primary group-hover:underline">
                    Enter {title} Dashboard &rarr;
                  </span>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
