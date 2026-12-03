import 'dotenv/config'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../generated/prisma/client.ts'

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
})

const prisma = new PrismaClient({ adapter })

const categories = [
  {
    name: 'Jalan Rusak',
    description: 'Kerusakan pada jalan umum',
  },
  {
    name: 'Lampu Jalan',
    description: 'Lampu penerangan jalan mati atau rusak',
  },
  {
    name: 'Drainase',
    description: 'Saluran air tersumbat atau rusak',
  },
  {
    name: 'Sampah',
    description: 'Penumpukan sampah dan pembuangan liar',
  },
  {
    name: 'Fasilitas Umum',
    description: 'Kerusakan fasilitas publik',
  },
]

async function main() {
  for (const category of categories) {
    await prisma.category.upsert({
      where: { name: category.name },
      update: { description: category.description },
      create: category,
    })
  }

  console.log('Data kategori berhasil disiapkan.')
}

main()
  .catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
