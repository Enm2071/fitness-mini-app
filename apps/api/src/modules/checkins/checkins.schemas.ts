import { z } from 'zod'

export const recordCheckInParamsSchema = z.object({
  memberId: z.string().min(1),
})
