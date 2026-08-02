import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateDepartmentDto } from "./dto/create-department.dto";

@Injectable()
export class DepartmentsService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.department.findMany({
      include: { designations: true, _count: { select: { employees: true } } },
      orderBy: { name: "asc" },
    });
  }

  async create(dto: CreateDepartmentDto) {
    const company = await this.prisma.company.findFirst();
    if (!company) {
      throw new NotFoundException(
        "No company found. Run the database seed before creating departments.",
      );
    }
    return this.prisma.department.create({
      data: { name: dto.name, companyId: company.id },
    });
  }

  async remove(id: string) {
    await this.prisma.department.delete({ where: { id } });
    return { success: true };
  }
}
