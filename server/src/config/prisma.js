
// Memuat environment variables dari file .env.
import "dotenv/config";

// Membaca sertifikat CA.
import { readFileSync } from "node:fs";

// Mengimpor PostgreSQL adapter untuk Prisma.
import { PrismaPg } from "@prisma/adapter-pg";

// Mengimpor Prisma Client yang telah dihasilkan Prisma.
import { PrismaClient } from "../../generated/prisma/client.ts";

// Membaca sertifikat CA dari server/ca.pem.
const caCertificate = readFileSync(
  new URL("../../ca.pem", import.meta.url),
  "utf8"
);

// Menyiapkan URL koneksi database.
const databaseUrl = new URL(process.env.DATABASE_URL);

// Hapus sslmode dari URL agar konfigurasi SSL di bawah
// digunakan secara eksplisit oleh PostgreSQL adapter.
databaseUrl.searchParams.delete("sslmode");

// Membuat adapter dengan verifikasi sertifikat TLS.
const adapter = new PrismaPg({
  connectionString: databaseUrl.toString(),
  ssl: {
    ca: caCertificate,
    rejectUnauthorized: true,
  },
});

// Membuat instance Prisma Client.
const prisma = new PrismaClient({
  adapter,
});

export default prisma;

