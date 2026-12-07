// src/lib/prisma.js
import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../../generated/prisma/client.ts";

let prismaInstance;

function createPrismaClient() {
  const url = process.env.DATABASE_URL || "mysql://root@localhost:3306/pwl26_film";
  const adapter = new PrismaMariaDb(url);
  return new PrismaClient({ adapter });
}

export const prisma = new Proxy(
  {},
  {
    get(_target, prop) {
      if (!prismaInstance) {
        prismaInstance = createPrismaClient();
      }
      const value = prismaInstance[prop];
      return typeof value === "function" ? value.bind(prismaInstance) : value;
    },
  },
);
