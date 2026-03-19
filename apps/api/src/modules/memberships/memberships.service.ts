import { PrismaClient } from '@prisma/client'
import { prisma } from '../../lib/prisma'
import { AppError } from '../../utils/appError'
import { formatDateOnly, parseDateOnly } from '../../utils/date'
import type { AssignMembershipBody, CancelMembershipBody } from './memberships.schemas'

type TransactionClient = Omit<
  PrismaClient,
  '$connect' | '$disconnect' | '$extends' | '$on' | '$transaction' | '$use'
>

const transactionOptions = {
  isolationLevel: 'Serializable' as const,
}

function mapMembership(membership: {
  id: string
  memberId: string
  planId: string
  startDate: Date
  endDate: Date | null
  cancellationEffectiveDate: Date | null
  createdAt: Date
  updatedAt: Date
}) {
  return {
    id: membership.id,
    memberId: membership.memberId,
    planId: membership.planId,
    startDate: formatDateOnly(membership.startDate)!,
    endDate: formatDateOnly(membership.endDate),
    cancellationEffectiveDate: formatDateOnly(membership.cancellationEffectiveDate),
    createdAt: membership.createdAt.toISOString(),
    updatedAt: membership.updatedAt.toISOString(),
  }
}

function isMembershipOverlapError(error: unknown) {
  return error instanceof Error && error.message.includes('memberships_no_overlap')
}

export async function assignMembership(memberId: string, input: AssignMembershipBody) {
  const startDate = parseDateOnly(input.startDate)

  try {
    const membership = await prisma.$transaction(
      async (tx: TransactionClient) => {
        await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${memberId}))`

        const [member, plan] = await Promise.all([
          tx.member.findUnique({ where: { id: memberId }, select: { id: true } }),
          tx.plan.findUnique({
            where: { id: input.planId },
            select: { id: true, isActive: true },
          }),
        ])

        if (!member) {
          throw new AppError('Member not found', 404, 'MEMBER_NOT_FOUND')
        }

        if (!plan || !plan.isActive) {
          throw new AppError('Plan not found or inactive', 404, 'PLAN_NOT_FOUND')
        }

        const overlappingMembership = await tx.membership.findFirst({
          where: {
            memberId,
            OR: [{ endDate: null }, { endDate: { gt: startDate } }],
          },
          select: { id: true },
        })

        if (overlappingMembership) {
          throw new AppError(
            'Member already has an active or overlapping membership',
            409,
            'ACTIVE_MEMBERSHIP_EXISTS'
          )
        }

        return tx.membership.create({
          data: {
            memberId,
            planId: input.planId,
            startDate,
          },
        })
      },
      transactionOptions
    )

    return mapMembership(membership)
  } catch (error) {
    if (isMembershipOverlapError(error)) {
      throw new AppError(
        'Member already has an overlapping membership',
        409,
        'ACTIVE_MEMBERSHIP_EXISTS'
      )
    }

    throw error
  }
}

export async function cancelMembership(
  membershipId: string,
  input: CancelMembershipBody
) {
  const cancellationEffectiveDate = parseDateOnly(input.cancellationEffectiveDate)

  const membership = await prisma.$transaction(
    async (tx: TransactionClient) => {
      const existingMembership = await tx.membership.findUnique({
        where: { id: membershipId },
      })

      if (!existingMembership) {
        throw new AppError('Membership not found', 404, 'MEMBERSHIP_NOT_FOUND')
      }

      await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${existingMembership.memberId}))`

      if (existingMembership.endDate) {
        throw new AppError(
          'Membership is already canceled',
          409,
          'MEMBERSHIP_ALREADY_CANCELED'
        )
      }

      if (cancellationEffectiveDate < existingMembership.startDate) {
        throw new AppError(
          'Cancellation effective date must be on or after the membership start date',
          400,
          'INVALID_CANCELLATION_DATE'
        )
      }

      return tx.membership.update({
        where: { id: membershipId },
        data: {
          cancellationEffectiveDate,
          endDate: cancellationEffectiveDate,
        },
      })
    },
    transactionOptions
  )

  return mapMembership(membership)
}
