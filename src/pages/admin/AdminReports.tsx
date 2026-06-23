import { useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BarChart3, Download, FileSpreadsheet, TrendingUp, GraduationCap, Users, CalendarCheck } from 'lucide-react'
import { toast } from '@/hooks/use-toast'

export function AdminReports() {
  const { students, teachers } = useStore()
  const [selectedTab, setSelectedTab] = useState('performance')

  const presentCount = students.reduce((acc, s) => acc + s.attendance.filter((a) => a.status === 'present').length, 0)
  const totalAttendance = students.reduce((acc, s) => acc + s.attendance.length, 0)
  const attendanceRate = totalAttendance ? Math.round((presentCount / totalAttendance) * 100) : 0

  const performanceData = students
    .map((s) => {
      const avg = s.grades.length
        ? Math.round(s.grades.reduce((a, g) => a + g.total, 0) / s.grades.length)
        : 0
      return { name: s.name, avg, id: s.id }
    })
    .sort((a, b) => b.avg - a.avg)

  const gradeDistribution = [
    { label: 'A (90-100)', count: students.filter((s) => s.grades.some((g) => g.total >= 90)).length, color: 'bg-success' },
    { label: 'B (80-89)', count: students.filter((s) => s.grades.some((g) => g.total >= 80 && g.total < 90)).length, color: 'bg-blue-500' },
    { label: 'C (70-79)', count: students.filter((s) => s.grades.some((g) => g.total >= 70 && g.total < 80)).length, color: 'bg-warning' },
    { label: 'D (60-69)', count: students.filter((s) => s.grades.some((g) => g.total >= 60 && g.total < 70)).length, color: 'bg-orange-500' },
    { label: 'F (<60)', count: students.filter((s) => s.grades.some((g) => g.total < 60)).length, color: 'bg-danger' },
  ]

  const maxGradeCount = Math.max(...gradeDistribution.map((g) => g.count), 1)

  const handleExport = () => {
    toast({
      title: 'Export Initiated',
      description: `${selectedTab === 'performance' ? 'Performance' : 'Attendance'} report download started.`,
      variant: 'success',
    })
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Reports & Analytics</h1>
          <p className="text-text-muted">School performance and attendance insights</p>
        </div>
        <Button onClick={handleExport}>
          <Download className="h-4 w-4 mr-2" /> Export Report
        </Button>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList>
          <TabsTrigger value="performance">
            <TrendingUp className="h-4 w-4 mr-2" /> Performance
          </TabsTrigger>
          <TabsTrigger value="attendance">
            <CalendarCheck className="h-4 w-4 mr-2" /> Attendance
          </TabsTrigger>
          <TabsTrigger value="overview">
            <BarChart3 className="h-4 w-4 mr-2" /> Overview
          </TabsTrigger>
        </TabsList>

        <TabsContent value="performance">
          <Card>
            <CardHeader>
              <CardTitle>Student Performance Ranking</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {performanceData.map((s, i) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.02 }}
                    className="flex items-center justify-between p-3 rounded-lg bg-secondary"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`text-sm font-bold w-8 ${
                        i === 0 ? 'text-yellow-500' : i === 1 ? 'text-gray-400' : i === 2 ? 'text-amber-600' : 'text-text-muted'
                      }`}>
                        #{i + 1}
                      </span>
                      <GraduationCap className="h-4 w-4 text-text-muted" />
                      <span className="text-sm font-medium text-text">{s.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-32 h-2 rounded-full bg-gray-200 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${s.avg}%` }}
                          transition={{ duration: 1, delay: i * 0.03 }}
                          className={`h-full rounded-full ${
                            s.avg >= 80 ? 'bg-success' : s.avg >= 70 ? 'bg-warning' : 'bg-danger'
                          }`}
                        />
                      </div>
                      <Badge variant={s.avg >= 80 ? 'success' : s.avg >= 70 ? 'warning' : 'danger'}>{s.avg}%</Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="mt-6 grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Grade Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {gradeDistribution.map((g) => (
                    <div key={g.label}>
                      <div className="flex justify-between text-sm mb-1">
                        <span>{g.label}</span>
                        <span className="font-medium">{g.count} students</span>
                      </div>
                      <div className="h-3 rounded-full bg-secondary overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(g.count / maxGradeCount) * 100}%` }}
                          transition={{ duration: 1 }}
                          className={`h-full rounded-full ${g.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Summary Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                    <span className="text-sm text-text-muted">Total Students</span>
                    <span className="text-lg font-bold">{students.length}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                    <span className="text-sm text-text-muted">Total Teachers</span>
                    <span className="text-lg font-bold">{teachers.length}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                    <span className="text-sm text-text-muted">Overall Average</span>
                    <span className="text-lg font-bold">
                      {students.length
                        ? Math.round(students.reduce((acc, s) => {
                            const avg = s.grades.length ? s.grades.reduce((a, g) => a + g.total, 0) / s.grades.length : 0
                            return acc + avg
                          }, 0) / students.length) + '%'
                        : 'N/A'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                    <span className="text-sm text-text-muted">Attendance Rate</span>
                    <span className="text-lg font-bold">{attendanceRate}%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                    <span className="text-sm text-text-muted">Top Performer</span>
                    <span className="text-lg font-bold">{performanceData[0]?.name || 'N/A'}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="attendance">
          <Card>
            <CardHeader>
              <CardTitle>Attendance Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1">
                  <p className="text-sm text-text-muted mb-2">Overall Attendance Rate</p>
                  <div className="h-5 rounded-full bg-secondary overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${attendanceRate}%` }}
                      transition={{ duration: 1.5 }}
                      className="h-full rounded-full bg-success"
                    />
                  </div>
                </div>
                <span className="text-3xl font-bold text-success">{attendanceRate}%</span>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-3 rounded-lg bg-green-50">
                  <p className="text-2xl font-bold text-success">
                    {students.reduce((acc, s) => acc + s.attendance.filter((a) => a.status === 'present').length, 0)}
                  </p>
                  <p className="text-xs text-green-600">Present</p>
                </div>
                <div className="text-center p-3 rounded-lg bg-red-50">
                  <p className="text-2xl font-bold text-danger">
                    {students.reduce((acc, s) => acc + s.attendance.filter((a) => a.status === 'absent').length, 0)}
                  </p>
                  <p className="text-xs text-red-600">Absent</p>
                </div>
                <div className="text-center p-3 rounded-lg bg-amber-50">
                  <p className="text-2xl font-bold text-warning">
                    {students.reduce((acc, s) => acc + s.attendance.filter((a) => a.status === 'late').length, 0)}
                  </p>
                  <p className="text-xs text-amber-600">Late</p>
                </div>
                <div className="text-center p-3 rounded-lg bg-blue-50">
                  <p className="text-2xl font-bold text-blue-500">
                    {students.reduce((acc, s) => acc + s.attendance.filter((a) => a.status === 'excused').length, 0)}
                  </p>
                  <p className="text-xs text-blue-600">Excused</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="overview">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-primary" />
                  Quick Stats
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { label: 'Total Students', value: students.length, icon: Users, color: 'text-primary' },
                    { label: 'Total Teachers', value: teachers.length, icon: Users, color: 'text-blue-500' },
                    { label: 'Classes', value: 6, icon: BarChart3, color: 'text-success' },
                    { label: 'Subjects', value: 6, icon: FileSpreadsheet, color: 'text-warning' },
                    { label: 'Attendance Rate', value: `${attendanceRate}%`, icon: CalendarCheck, color: 'text-info' },
                  ].map((item, i) => {
                    const Icon = item.icon
                    return (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-center justify-between p-3 rounded-lg bg-secondary"
                      >
                        <div className="flex items-center gap-2">
                          <Icon className={`h-4 w-4 ${item.color}`} />
                          <span className="text-sm text-text-muted">{item.label}</span>
                        </div>
                        <span className="text-sm font-bold text-text">{item.value}</span>
                      </motion.div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Top Students
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {performanceData.slice(0, 5).map((s, i) => (
                    <motion.div
                      key={s.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center justify-between p-3 rounded-lg bg-secondary"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                          i === 0 ? 'bg-yellow-100 text-yellow-700' : i === 1 ? 'bg-gray-100 text-gray-600' : i === 2 ? 'bg-amber-100 text-amber-700' : 'bg-secondary text-text-muted'
                        }`}>
                          {i + 1}
                        </span>
                        <span className="text-sm font-medium">{s.name}</span>
                      </div>
                      <Badge variant="success">{s.avg}%</Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  )
}
