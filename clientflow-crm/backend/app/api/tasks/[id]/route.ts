import { NextRequest } from 'next/server'
import { TaskService } from '@/services/taskService'
import { taskSchema } from '@/validations/taskSchema'
import { successResponse, errorResponse } from '@/utils/response'

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = req.headers.get('x-user-id')
    if (!userId) return errorResponse('Unauthorized', 401)

    const body = await req.json()
    const validatedData = taskSchema.partial().parse(body)

    const task = await TaskService.update(params.id, userId, validatedData)
    return successResponse(task)
  } catch (error: any) {
    return errorResponse(error.message)
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = req.headers.get('x-user-id')
    if (!userId) return errorResponse('Unauthorized', 401)

    await TaskService.delete(params.id, userId)
    return successResponse({ message: 'Task deleted' })
  } catch (error: any) {
    return errorResponse(error.message)
  }
}
