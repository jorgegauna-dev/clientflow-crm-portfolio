export type ClientStatus = 'lead' | 'active' | 'inactive'
export type TaskStatus = 'todo' | 'in_progress' | 'completed'
export type TaskPriority = 'low' | 'medium' | 'high'

export interface Client {
  id: string
  user_id: string
  name: string
  email: string
  company: string
  status: ClientStatus
  phone: string
  created_at: string
}

export interface Task {
  id: string
  user_id: string
  client_id: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  due_date: string
  created_at: string
  client?: Client
}

export interface DashboardStats {
  totalClients: number
  activeClients: number
  pendingTasks: number
  completedTasks: number
}
