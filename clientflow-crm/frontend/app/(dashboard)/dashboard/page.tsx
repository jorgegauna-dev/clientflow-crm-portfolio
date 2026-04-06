'use client'

import { useEffect, useState } from 'react'
import { StatCard } from '@/components/StatCard'
import { Users, CheckCircle, Clock, AlertCircle } from 'lucide-react'
import { DashboardStats } from '@/types'

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // In a real app, this would fetch from the backend API
    const fetchStats = async () => {
      try {
        // Mock data for initial load
        setStats({
          totalClients: 24,
          activeClients: 18,
          pendingTasks: 12,
          completedTasks: 45
        })
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading) return <div className="animate-pulse space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="h-32 bg-white rounded-xl shadow-sm border border-gray-100"></div>
      ))}
    </div>
  </div>

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-500">Welcome back! Here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Clients"
          value={stats?.totalClients || 0}
          icon={<Users className="w-6 h-6 text-blue-600" />}
          trend="+4% from last month"
          color="blue"
        />
        <StatCard
          title="Active Projects"
          value={stats?.activeClients || 0}
          icon={<CheckCircle className="w-6 h-6 text-green-600" />}
          trend="+2 new this week"
          color="green"
        />
        <StatCard
          title="Pending Tasks"
          value={stats?.pendingTasks || 0}
          icon={<Clock className="w-6 h-6 text-amber-600" />}
          trend="5 due today"
          color="amber"
        />
        <StatCard
          title="Overdue"
          value={2}
          icon={<AlertCircle className="w-6 h-6 text-red-600" />}
          trend="-1 from yesterday"
          color="red"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold mb-4">Recent Clients</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold">
                    {String.fromCharCode(64 + i)}
                  </div>
                  <div>
                    <p className="font-medium">Client {i}</p>
                    <p className="text-xs text-gray-500">Added 2 days ago</p>
                  </div>
                </div>
                <span className="text-xs font-medium px-2 py-1 bg-green-50 text-green-700 rounded-full">Active</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold mb-4">Upcoming Tasks</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors border-l-4 border-amber-400">
                <div className="flex-1">
                  <p className="font-medium">Follow up with Client {i}</p>
                  <p className="text-xs text-gray-500">Due tomorrow at 10:00 AM</p>
                </div>
                <span className="text-xs font-medium text-gray-400">High Priority</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
