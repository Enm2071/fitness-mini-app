import { Router } from 'express'
import { asyncHandler } from '../../utils/asyncHandler'
import { listPlansController } from './plans.controller'

export const plansRouter = Router()

plansRouter.get('/', asyncHandler(listPlansController))
