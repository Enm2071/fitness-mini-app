import { Router } from 'express'
import { membersRouter } from '../modules/members/members.routes'
import { plansRouter } from '../modules/plans/plans.routes'
import { membershipsRouter } from '../modules/memberships/memberships.routes'
import { checkInsRouter } from '../modules/checkins/checkins.routes'

export const apiRouter = Router()

apiRouter.use('/members', membersRouter)
apiRouter.use('/plans', plansRouter)
apiRouter.use(membershipsRouter)
apiRouter.use('/members', checkInsRouter)
