import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("admin123", 10);

  await prisma.user.upsert({
    where: { email: "admin@jamiatulmarif.com" },
    update: {},
    create: {
      email: "admin@jamiatulmarif.com",
      name: "Admin",
      password,
    },
  });

  console.log("Admin user created successfully");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());