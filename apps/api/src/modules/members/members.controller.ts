import type { Request, Response } from 'express'
import { createMember, getMemberSummary, listMembers } from './members.service'
import type { CreateMemberBody, MemberSearchQuery } from './members.schemas'

export async function createMemberController(
  req: Request<unknown, unknown, CreateMemberBody>,
  res: Response
) {
  const member = await createMember(req.body)
  res.status(201).json(member)
}

export async function listMembersController(
  req: Request<unknown, unknown, unknown, MemberSearchQuery>,
  res: Response
) {
  const members = await listMembers(req.query.q)
  res.json(members)
}

export async function getMemberSummaryController(
  req: Request<{ memberId: string }>,
  res: Response
) {
  const member = await getMemberSummary(req.params.memberId)
  res.json(member)
}
