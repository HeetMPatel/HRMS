import { PrismaClient, RoleName } from "@prisma/client";
import * as bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const company = await prisma.company.upsert({
    where: { id: "seed-company" },
    update: {},
    create: {
      id: "seed-company",
      name: "My Company",
      timezone: "Asia/Kolkata",
    },
  });

  const department = await prisma.department.upsert({
    where: { companyId_name: { companyId: company.id, name: "Engineering" } },
    update: {},
    create: {
      name: "Engineering",
      companyId: company.id,
    },
  });

  const designation = await prisma.designation.upsert({
    where: {
      departmentId_title: { departmentId: department.id, title: "Software Engineer" },
    },
    update: {},
    create: {
      title: "Software Engineer",
      departmentId: department.id,
    },
  });

  const employee = await prisma.employee.upsert({
    where: { employeeCode: "EMP001" },
    update: {},
    create: {
      employeeCode: "EMP001",
      firstName: "Admin",
      lastName: "User",
      companyId: company.id,
      departmentId: department.id,
      designationId: designation.id,
    },
  });

  const passwordHash = await bcrypt.hash("Admin@123", 10);

  await prisma.user.upsert({
    where: { email: "admin@company.com" },
    update: {},
    create: {
      email: "admin@company.com",
      passwordHash,
      role: RoleName.ADMIN,
      employeeId: employee.id,
    },
  });

  console.log("Seed complete.");
  console.log("Login with: admin@company.com / Admin@123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
