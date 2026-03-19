import type { Request, Response } from 'express'
import { recordCheckIn } from './checkins.service'

export async function recordCheckInController(
  req: Request<{ memberId: string }>,
  res: Response
) {
  const checkIn = await recordCheckIn(req.params.memberId)
  res.status(201).json(checkIn)
}
