import { prisma } from '../../lib/prisma'
import { AppError } from '../../utils/appError'
import { formatDateOnly, startOfTodayUtc } from '../../utils/date'
import type { CreateMemberBody } from './members.schemas'

function mapMember(member: {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string | null
  createdAt: Date
  updatedAt: Date
}) {
  return {
    id: member.id,
    firstName: member.firstName,
    lastName: member.lastName,
    email: member.email,
    phone: member.phone,
    createdAt: member.createdAt.toISOString(),
    updatedAt: member.updatedAt.toISOString(),
  }
}

function mapPlan(plan: {
  id: string
  name: string
  description: string | null
  priceCents: number
  billingInterval: 'MONTHLY' | 'YEARLY'
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}) {
  return {
    id: plan.id,
    name: plan.name,
    description: plan.description,
    priceCents: plan.priceCents,
    billingInterval: plan.billingInterval,
    isActive: plan.isActive,
    createdAt: plan.createdAt.toISOString(),
    updatedAt: plan.updatedAt.toISOString(),
  }
}

function mapMembership(
  membership:
    | ({
        id: string
        memberId: string
        planId: string
        startDate: Date
        endDate: Date | null
        cancellationEffectiveDate: Date | null
      } & {
        plan: {
          id: string
          name: string
          description: string | null
          priceCents: number
          billingInterval: 'MONTHLY' | 'YEARLY'
          isActive: boolean
          createdAt: Date
          updatedAt: Date
        }
      })
    | null
) {
  if (!membership) return null

  const today = startOfTodayUtc()
  const isActive = membership.endDate === null || membership.endDate > today

  return {
    id: membership.id,
    memberId: membership.memberId,
    planId: membership.planId,
    startDate: formatDateOnly(membership.startDate)!,
    endDate: formatDateOnly(membership.endDate),
    cancellationEffectiveDate: formatDateOnly(membership.cancellationEffectiveDate),
    isActive,
    status: isActive ? 'ACTIVE' : 'CANCELED',
    plan: mapPlan(membership.plan),
  }
}

export async function createMember(input: CreateMemberBody) {
  const existing = await prisma.member.findUnique({
    where: { email: input.email },
    select: { id: true },
  })

  if (existing) {
    throw new AppError('A member with this email already exists', 409, 'EMAIL_IN_USE')
  }

  const member = await prisma.member.create({
    data: {
      firstName: input.firstName.trim(),
      lastName: input.lastName.trim(),
      email: input.email,
      phone: input.phone?.trim() || null,
    },
  })

  return mapMember(member)
}

export async function listMembers(query?: string) {
  const trimmedQuery = query?.trim()

  const members = await prisma.member.findMany({
    where: trimmedQuery
      ? {
          OR: [
            { firstName: { contains: trimmedQuery, mode: 'insensitive' } },
            { lastName: { contains: trimmedQuery, mode: 'insensitive' } },
            { email: { contains: trimmedQuery, mode: 'insensitive' } },
          ],
        }
      : undefined,
    orderBy: [{ lastName: 'asc' }, { firstName: 'asc' }],
  })

  return members.map(mapMember)
}

export async function getMemberSummary(memberId: string) {
  const today = startOfTodayUtc()
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)

  const [member, activeMembership, lastCheckIn, checkInCount] = await prisma.$transaction([
    prisma.member.findUnique({ where: { id: memberId } }),
    prisma.membership.findFirst({
      where: {
        memberId,
        startDate: { lte: today },
        OR: [{ endDate: null }, { endDate: { gt: today } }],
      },
      include: { plan: true },
      orderBy: { startDate: 'desc' },
    }),
    prisma.checkIn.findFirst({
      where: { memberId },
      orderBy: { checkedInAt: 'desc' },
    }),
    prisma.checkIn.count({
      where: {
        memberId,
        checkedInAt: { gte: thirtyDaysAgo },
      },
    }),
  ])

  if (!member) {
    throw new AppError('Member not found', 404, 'MEMBER_NOT_FOUND')
  }

  return {
    ...mapMember(member),
    activeMembership: mapMembership(activeMembership),
    lastCheckInAt: lastCheckIn?.checkedInAt.toISOString() ?? null,
    checkInCountLast30Days: checkInCount,
  }
}
