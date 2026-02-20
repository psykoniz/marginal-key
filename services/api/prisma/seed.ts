import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@marginal.com' },
    update: {},
    create: {
      email: 'admin@marginal.com',
      passwordHash: adminPassword,
      displayName: 'Admin',
      role: 'ADMIN',
    },
  });

  const userPassword = await bcrypt.hash('user123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'user@marginal.com' },
    update: {},
    create: {
      email: 'user@marginal.com',
      passwordHash: userPassword,
      displayName: 'Crixos',
      flammesBalance: 350,
    },
  });

  for (const key of [
    { keyPublicId: 'KEY-001', claimCodeHash: 'CLAIM-001' },
    { keyPublicId: 'KEY-002', claimCodeHash: 'CLAIM-002' },
  ]) {
    await prisma.key.upsert({
      where: { keyPublicId: key.keyPublicId },
      update: {},
      create: key,
    });
  }

  for (const event of [
    { title: 'Marginal Pop-up Paris', city: 'Paris', venue: 'Le Marais', startsAt: new Date(), pointsAward: 100 },
    { title: 'Secret Party', city: 'London', venue: 'TBA', startsAt: new Date(Date.now() + 86400000), pointsAward: 200 },
  ]) {
    await prisma.event.upsert({
      where: { title: event.title },
      update: {},
      create: event,
    });
  }

  for (const adv of [
    { title: 'Early Access Drop', description: 'Get 1 hour early access to the next drop.', costFlammes: 350 },
    { title: 'Free Shipping', description: 'Free shipping on your next order.', costFlammes: 150 },
  ]) {
    await prisma.advantage.upsert({
      where: { title: adv.title },
      update: {},
      create: adv,
    });
  }

  console.log('Seed completed.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
