import type { Request, Response } from 'express'
import { assignMembership, cancelMembership } from './memberships.service'
import type { AssignMembershipBody, CancelMembershipBody } from './memberships.schemas'

export async function assignMembershipController(
  req: Request<{ memberId: string }, unknown, AssignMembershipBody>,
  res: Response
) {
  const membership = await assignMembership(req.params.memberId, req.body)
  res.status(201).json(membership)
}

export async function cancelMembershipController(
  req: Request<{ membershipId: string }, unknown, CancelMembershipBody>,
  res: Response
) {
  const membership = await cancelMembership(req.params.membershipId, req.body)
  res.json(membership)
}
