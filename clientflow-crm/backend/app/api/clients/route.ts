import { NextRequest } from 'next/server'
import { ClientService } from '@/services/clientService'
import { clientSchema } from '@/validations/clientSchema'
import { successResponse, errorResponse } from '@/utils/response'

export async function GET(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id')
    if (!userId) return errorResponse('Unauthorized', 401)

    const clients = await ClientService.getAll(userId)
    return successResponse(clients)
  } catch (error: any) {
    return errorResponse(error.message)
  }
}

export async function POST(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id')
    if (!userId) return errorResponse('Unauthorized', 401)

    const body = await req.json()
    const validatedData = clientSchema.parse(body)

    const client = await ClientService.create(userId, validatedData)
    return successResponse(client, 201)
  } catch (error: any) {
    return errorResponse(error.message)
  }
}
