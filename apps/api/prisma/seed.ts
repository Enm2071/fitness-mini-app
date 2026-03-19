import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const plans = [
    {
      name: 'Standard Monthly',
      description: 'Unlimited gym floor access and one class per week.',
      priceCents: 4999,
      billingInterval: 'MONTHLY' as const,
    },
    {
      name: 'Performance Annual',
      description: 'Unlimited classes, coaching check-ins, annual billing.',
      priceCents: 49900,
      billingInterval: 'YEARLY' as const,
    },
  ]

  for (const plan of plans) {
    await prisma.plan.upsert({
      where: { name: plan.name },
      update: {
        description: plan.description,
        priceCents: plan.priceCents,
        billingInterval: plan.billingInterval,
        isActive: true,
      },
      create: {
        ...plan,
        isActive: true,
      },
    })
  }
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (error) => {
    console.error(error)
    await prisma.$disconnect()
    process.exit(1)
  })
