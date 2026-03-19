import { z } from 'zod'

export const memberIdParamsSchema = z.object({
  memberId: z.string().min(1),
})

export const createMemberBodySchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required'),
  lastName: z.string().trim().min(1, 'Last name is required'),
  email: z
    .string()
    .trim()
    .email('Email is invalid')
    .transform((value) => value.toLowerCase()),
  phone: z.string().trim().optional().transform((value) => value || undefined),
})

export const memberSearchQuerySchema = z.object({
  q: z.string().trim().optional(),
})

export type CreateMemberBody = z.infer<typeof createMemberBodySchema>
export type MemberSearchQuery = z.infer<typeof memberSearchQuerySchema>
