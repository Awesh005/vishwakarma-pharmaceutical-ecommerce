import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient({ log: ['error'] });



async function main() {
  console.log('🌱 Seeding database...\n');

  // 1. Create admin user
  const adminHash = await bcrypt.hash('admin123', 10);
  const admin = await prisma.customer.upsert({
    where: { email: 'admin@vishwakarma.com' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@vishwakarma.com',
      password: adminHash,
      role: 'admin',
      phone: '9999999999',
    },
  });
  console.log(`✅ Admin created: ${admin.email} / password: admin123`);

  // 2. Sample products
  const products = [
    {
      name: 'Aloe Compound C1',
      medicineCode: 'SC-001',
      category: 'Spagiric Medicine',
      bottleSize: '30ml',
      price: 250,
      description: 'A spagyric preparation for digestive disorders and liver support.',
      prescriptionRequired: false,
      stock: 100,
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80',
    },
    {
      name: 'Belladonna 30x',
      medicineCode: 'DM-001',
      category: 'Dilution Medicine',
      bottleSize: '30ml',
      price: 180,
      description: 'Classical dilution for fever, inflammation and neurological symptoms.',
      prescriptionRequired: true,
      stock: 75,
      image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=400&q=80',
    },
    {
      name: 'Bio-Tonic Syrup',
      medicineCode: 'TS-001',
      category: 'Tonics & Syrups',
      bottleSize: '120ml',
      price: 380,
      description: 'An energizing tonic for general weakness and immune support.',
      prescriptionRequired: false,
      stock: 50,
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&q=80',
    },
    {
      name: 'Compound Nerve Tonic',
      medicineCode: 'CM-001',
      category: 'Compound Medicine',
      bottleSize: '60ml',
      price: 320,
      description: 'Compound formula for nervous system support and stress relief.',
      prescriptionRequired: false,
      stock: 60,
      image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&q=80',
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { medicineCode: product.medicineCode },
      update: {},
      create: product,
    });
  }
  console.log(`✅ ${products.length} sample products created`);

  console.log('\n🎉 Database seeded successfully!');
  console.log('\n📋 Admin Login Credentials:');
  console.log('   Email:    admin@vishwakarma.com');
  console.log('   Password: admin123\n');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
