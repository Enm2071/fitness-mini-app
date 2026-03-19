import { Router } from 'express'
import { asyncHandler } from '../../utils/asyncHandler'
import { validateBody, validateParams, validateQuery } from '../../utils/validation'
import {
  createMemberController,
  getMemberSummaryController,
  listMembersController,
} from './members.controller'
import {
  createMemberBodySchema,
  memberIdParamsSchema,
  memberSearchQuerySchema,
} from './members.schemas'

export const membersRouter = Router()

membersRouter.post('/', validateBody(createMemberBodySchema), asyncHandler(createMemberController))
membersRouter.get('/', validateQuery(memberSearchQuerySchema), asyncHandler(listMembersController))
membersRouter.get(
  '/:memberId',
  validateParams(memberIdParamsSchema),
  asyncHandler(getMemberSummaryController)
)
