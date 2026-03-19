import type { Request, Response } from 'express'
import { listPlans } from './plans.service'

export async function listPlansController(_req: Request, res: Response) {
  const plans = await listPlans()
  res.json(plans)
}
