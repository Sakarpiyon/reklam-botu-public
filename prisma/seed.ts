import { PrismaClient, Platform } from "@prisma/client";
import { randomBytes, scryptSync } from "crypto";

const prisma = new PrismaClient();

function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

const clients = [["ornek-firma", "Örnek Firma"]] as const;

async function main() {
  const existingAdmin = await prisma.user.findUnique({ where: { username: "admin" } });
  if (!existingAdmin) {
    const password = process.env.DEMO_ADMIN_PASSWORD;
    if (!password || password.length < 12) {
      throw new Error("Set DEMO_ADMIN_PASSWORD to at least 12 characters before seeding.");
    }
    await prisma.user.create({
      data: {
        username: "admin",
        passwordHash: hashPassword(password),
        role: "ADMIN"
      }
    });
  }

  for (const [slug, name] of clients) {
    const client = await prisma.client.upsert({
      where: { slug },
      update: { name },
      create: { slug, name }
    });

    for (const platform of [Platform.GOOGLE_ADS, Platform.META_ADS, Platform.LINKEDIN_ADS]) {
      await prisma.clientPlatform.upsert({
        where: { clientId_platform: { clientId: client.id, platform } },
        update: {},
        create: { clientId: client.id, platform }
      });
    }
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
