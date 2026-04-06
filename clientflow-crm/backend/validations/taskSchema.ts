import { z } from 'zod'

export const taskSchema = z.object({
  client_id: z.string().uuid('Invalid client ID'),
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().optional(),
  status: z.enum(['todo', 'in_progress', 'completed']).default('todo'),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
  due_date: z.string().optional(),
})

export type TaskInput = z.infer<typeof taskSchema>
