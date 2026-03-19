import assert from 'node:assert/strict'
import test from 'node:test'
import request from 'supertest'
import { PrismaClient } from '@prisma/client'
import { createApp } from '../src/app'

const prisma = new PrismaClient()
const app = createApp()

test.beforeEach(async () => {
  await prisma.checkIn.deleteMany()
  await prisma.membership.deleteMany()
  await prisma.plan.deleteMany()
  await prisma.member.deleteMany()
})

test.after(async () => {
  await prisma.$disconnect()
})

test('assigning a second active membership returns 409', async () => {
  const member = await prisma.member.create({
    data: {
      firstName: 'Casey',
      lastName: 'Jordan',
      email: 'casey@example.com',
    },
  })

  const firstPlan = await prisma.plan.create({
    data: {
      name: 'Starter',
      description: 'Starter plan',
      priceCents: 3000,
      billingInterval: 'MONTHLY',
      isActive: true,
    },
  })

  const secondPlan = await prisma.plan.create({
    data: {
      name: 'Unlimited',
      description: 'Unlimited plan',
      priceCents: 6000,
      billingInterval: 'MONTHLY',
      isActive: true,
    },
  })

  const firstResponse = await request(app)
    .post(`/members/${member.id}/memberships`)
    .send({
      planId: firstPlan.id,
      startDate: '2026-03-18',
    })

  assert.equal(firstResponse.status, 201)

  const secondResponse = await request(app)
    .post(`/members/${member.id}/memberships`)
    .send({
      planId: secondPlan.id,
      startDate: '2026-03-19',
    })

  assert.equal(secondResponse.status, 409)
  assert.equal(secondResponse.body.code, 'ACTIVE_MEMBERSHIP_EXISTS')
})
