'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Table } from '@/components/ui/Table'
import { Badge } from '@/components/ui/Badge'
import { Plus, Search, Calendar, Clock, CheckCircle2 } from 'lucide-react'
import { Task } from '@/types'

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      setTasks([
        { id: '1', title: 'Initial Consultation', status: 'completed', priority: 'high', due_date: '2024-03-20', client_id: 'c1', user_id: 'u1', created_at: '2024-03-15', description: '' },
        { id: '2', title: 'Send Proposal', status: 'in_progress', priority: 'medium', due_date: '2024-03-25', client_id: 'c2', user_id: 'u1', created_at: '2024-03-18', description: '' },
        { id: '3', title: 'Contract Review', status: 'todo', priority: 'high', due_date: '2024-03-28', client_id: 'c3', user_id: 'u1', created_at: '2024-03-20', description: '' },
      ])
      setLoading(false)
    }, 800)
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tasks</h1>
          <p className="text-gray-500">Track your progress and deadlines</p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          New Task
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-lg">
            <Clock className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">To Do</p>
            <p className="text-xl font-bold">8</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 rounded-lg">
            <Clock className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">In Progress</p>
            <p className="text-xl font-bold">4</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-lg">
            <CheckCircle2 className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Completed</p>
            <p className="text-xl font-bold">12</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <Table
          loading={loading}
          headers={['Task', 'Status', 'Priority', 'Due Date', '']}
          rows={tasks.map(task => [
            <div className="flex flex-col">
              <span className="font-medium">{task.title}</span>
              <span className="text-xs text-gray-400">Project Alpha</span>
            </div>,
            <Badge variant={task.status === 'completed' ? 'success' : task.status === 'in_progress' ? 'warning' : 'neutral'}>
              {task.status.replace('_', ' ')}
            </Badge>,
            <span className={`text-xs font-bold uppercase ${task.priority === 'high' ? 'text-red-500' : task.priority === 'medium' ? 'text-amber-500' : 'text-blue-500'}`}>
              {task.priority}
            </span>,
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="w-4 h-4" />
              {new Date(task.due_date).toLocaleDateString()}
            </div>,
            <Button variant="ghost" size="sm">Edit</Button>
          ])}
        />
      </div>
    </div>
  )
}
