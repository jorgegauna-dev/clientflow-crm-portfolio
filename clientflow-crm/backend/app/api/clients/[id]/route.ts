import { NextRequest } from 'next/server'
import { ClientService } from '@/services/clientService'
import { clientSchema } from '@/validations/clientSchema'
import { successResponse, errorResponse } from '@/utils/response'

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = req.headers.get('x-user-id')
    if (!userId) return errorResponse('Unauthorized', 401)

    const body = await req.json()
    const validatedData = clientSchema.partial().parse(body)

    const client = await ClientService.update(params.id, userId, validatedData)
    return successResponse(client)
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

    await ClientService.delete(params.id, userId)
    return successResponse({ message: 'Client deleted' })
  } catch (error: any) {
    return errorResponse(error.message)
  }
}
