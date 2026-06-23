import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import type { ReactElement } from 'react'

interface StatCardProps {
  title: string
  value: string | number
  icon: ReactElement
  description?: string
  trend?: 'up' | 'down'
  color?: string
}

export function StatCard({ title, value, icon, description, trend, color = 'primary' }: StatCardProps) {
  const colorMap: Record<string, string> = {
    primary: 'bg-primary-light text-primary',
    success: 'bg-green-100 text-green-600',
    warning: 'bg-amber-100 text-amber-600',
    danger: 'bg-red-100 text-red-600',
    info: 'bg-blue-100 text-blue-600',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm text-text-muted">{title}</p>
              <p className="text-2xl font-bold text-text">{value}</p>
              {description && (
                <p className="text-xs text-text-muted">{description}</p>
              )}
            </div>
            <div className={`h-12 w-12 rounded-xl ${colorMap[color] || colorMap.primary} flex items-center justify-center`}>
              {icon}
            </div>
          </div>
          {trend && (
            <div className="mt-3 flex items-center gap-1 text-xs">
              <span className={trend === 'up' ? 'text-success' : 'text-danger'}>
                {trend === 'up' ? '↑' : '↓'}
              </span>
              <span className="text-text-muted">vs last month</span>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
