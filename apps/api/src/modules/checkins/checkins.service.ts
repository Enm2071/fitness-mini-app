import { prisma } from '../../lib/prisma'
import { AppError } from '../../utils/appError'
import { startOfTodayUtc } from '../../utils/date'

export async function recordCheckIn(memberId: string) {
  const today = startOfTodayUtc()

  const [member, activeMembership] = await prisma.$transaction([
    prisma.member.findUnique({ where: { id: memberId }, select: { id: true } }),
    prisma.membership.findFirst({
      where: {
        memberId,
        startDate: { lte: today },
        OR: [{ endDate: null }, { endDate: { gt: today } }],
      },
      orderBy: { startDate: 'desc' },
    }),
  ])

  if (!member) {
    throw new AppError('Member not found', 404, 'MEMBER_NOT_FOUND')
  }

  if (!activeMembership) {
    throw new AppError(
      'Member does not have an active membership',
      409,
      'NO_ACTIVE_MEMBERSHIP'
    )
  }

  const checkIn = await prisma.checkIn.create({
    data: {
      memberId,
      membershipId: activeMembership.id,
    },
  })

  return {
    id: checkIn.id,
    memberId: checkIn.memberId,
    membershipId: checkIn.membershipId,
    checkedInAt: checkIn.checkedInAt.toISOString(),
  }
}
