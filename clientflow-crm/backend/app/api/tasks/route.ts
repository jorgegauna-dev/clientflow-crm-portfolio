import { NextRequest } from 'next/server'
import { TaskService } from '@/services/taskService'
import { taskSchema } from '@/validations/taskSchema'
import { successResponse, errorResponse } from '@/utils/response'

export async function GET(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id')
    if (!userId) return errorResponse('Unauthorized', 401)

    const tasks = await TaskService.getAll(userId)
    return successResponse(tasks)
  } catch (error: any) {
    return errorResponse(error.message)
  }
}

export async function POST(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id')
    if (!userId) return errorResponse('Unauthorized', 401)

    const body = await req.json()
    const validatedData = taskSchema.parse(body)

    const task = await TaskService.create(userId, validatedData)
    return successResponse(task, 201)
  } catch (error: any) {
    return errorResponse(error.message)
  }
}
