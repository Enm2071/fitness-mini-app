import { z } from 'zod'

export const assignMembershipParamsSchema = z.object({
  memberId: z.string().min(1),
})

export const assignMembershipBodySchema = z.object({
  planId: z.string().min(1, 'Plan is required'),
  startDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Start date must be in YYYY-MM-DD format'),
})

export const cancelMembershipParamsSchema = z.object({
  membershipId: z.string().min(1),
})

export const cancelMembershipBodySchema = z.object({
  cancellationEffectiveDate: z
    .string()
    .regex(
      /^\d{4}-\d{2}-\d{2}$/,
      'Cancellation effective date must be in YYYY-MM-DD format'
    ),
})

export type AssignMembershipBody = z.infer<typeof assignMembershipBodySchema>
export type CancelMembershipBody = z.infer<typeof cancelMembershipBodySchema>
