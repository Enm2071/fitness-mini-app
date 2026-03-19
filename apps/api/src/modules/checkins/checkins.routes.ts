import { Router } from 'express'
import { asyncHandler } from '../../utils/asyncHandler'
import { validateParams } from '../../utils/validation'
import { recordCheckInController } from './checkins.controller'
import { recordCheckInParamsSchema } from './checkins.schemas'

export const checkInsRouter = Router()

checkInsRouter.post(
  '/:memberId/check-ins',
  validateParams(recordCheckInParamsSchema),
  asyncHandler(recordCheckInController)
)
