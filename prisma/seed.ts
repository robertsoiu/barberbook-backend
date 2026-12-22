import 'dotenv/config';
import { randomUUID } from 'crypto';
import prisma from '../src/config/prisma';

async function main() {
  const demoUser = await prisma.user.upsert({
    where: { email: 'alex.popescu@example.com' },
    update: {},
    create: {
      id: randomUUID(),
      name: 'Alex Popescu',
      email: 'alex.popescu@example.com',
      password: 'change-me-in-dev', // în producție folosește un hash (ex. bcrypt/argon2)
      role: 'CUSTOMER',
      phone: '+40700000000',
      updatedAt: new Date(),
    },
  });

  const servicesData = [
    {
      id: randomUUID(),
      name: 'Tuns clasic',
      description: 'Tuns standard cu foarfeca și mașina',
      duration: 30,
      price: 60,
      isActive: true,
      updatedAt: new Date(),
    },
    {
      id: randomUUID(),
      name: 'Aranjat barbă',
      description: 'Contur, tuns și prosop cald',
      duration: 20,
      price: 40,
      isActive: true,
      updatedAt: new Date(),
    },
    {
      id: randomUUID(),
      name: 'Pachet complet (Tuns + Barbă)',
      description: 'Tuns complet și aranjat barbă',
      duration: 50,
      price: 90,
      isActive: true,
      updatedAt: new Date(),
    },
    {
      id: randomUUID(),
      name: 'Contur & styling',
      description: 'Finisaj rapid și produse de styling',
      duration: 15,
      price: 35,
      isActive: true,
      updatedAt: new Date(),
    },
  ];

  for (const service of servicesData) {
    const existing = await prisma.service.findFirst({
      where: { name: service.name },
    });

    if (!existing) {
      await prisma.service.create({ data: service });
    }
  }

  console.log('Seed finalizat:', {
    userId: demoUser.id,
    email: demoUser.email,
    role: demoUser.role,
    servicesCount: await prisma.service.count(),
  });
}

main()
  .catch((error) => {
    console.error('Eroare la seed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });