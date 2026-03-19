import { Router } from 'express'
import { asyncHandler } from '../../utils/asyncHandler'
import { validateBody, validateParams } from '../../utils/validation'
import {
  assignMembershipController,
  cancelMembershipController,
} from './memberships.controller'
import {
  assignMembershipBodySchema,
  assignMembershipParamsSchema,
  cancelMembershipBodySchema,
  cancelMembershipParamsSchema,
} from './memberships.schemas'

export const membershipsRouter = Router()

membershipsRouter.post(
  '/members/:memberId/memberships',
  validateParams(assignMembershipParamsSchema),
  validateBody(assignMembershipBodySchema),
  asyncHandler(assignMembershipController)
)

membershipsRouter.post(
  '/memberships/:membershipId/cancel',
  validateParams(cancelMembershipParamsSchema),
  validateBody(cancelMembershipBodySchema),
  asyncHandler(cancelMembershipController)
)
