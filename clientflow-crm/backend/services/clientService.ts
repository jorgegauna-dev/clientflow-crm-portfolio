import { supabaseAdmin } from '@/lib/supabase'
import { ClientInput } from '@/validations/clientSchema'

export class ClientService {
  static async getAll(userId: string) {
    const { data, error } = await supabaseAdmin
      .from('clients')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data
  }

  static async create(userId: string, input: ClientInput) {
    const { data, error } = await supabaseAdmin
      .from('clients')
      .insert([{ ...input, user_id: userId }])
      .select()
      .single()

    if (error) throw error
    return data
  }

  static async update(id: string, userId: string, input: Partial<ClientInput>) {
    const { data, error } = await supabaseAdmin
      .from('clients')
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
      .from('clients')
      .delete()
      .eq('id', id)
      .eq('user_id', userId)

    if (error) throw error
    return true
  }
}
