import { supabaseAdmin } from '@/lib/supabase'
import { TaskInput } from '@/validations/taskSchema'

export class TaskService {
  static async getAll(userId: string) {
    const { data, error } = await supabaseAdmin
      .from('tasks')
      .select('*, clients(name, company)')
      .eq('user_id', userId)
      .order('due_date', { ascending: true })

    if (error) throw error
    return data
  }

  static async create(userId: string, input: TaskInput) {
    const { data, error } = await supabaseAdmin
      .from('tasks')
      .insert([{ ...input, user_id: userId }])
      .select()
      .single()

    if (error) throw error
    return data
  }

  static async update(id: string, userId: string, input: Partial<TaskInput>) {
    const { data, error } = await supabaseAdmin
      .from('tasks')
      .update(input)
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single()

    if (error) throw error
    return data
  }

  static async delete(id: string, userId: string) {
    const { error } = await supabaseAdmin
      .from('tasks')
      .delete()
      .eq('id', id)
      .eq('user_id', userId)

    if (error) throw error
    return true
  }
}
