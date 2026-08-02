import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateEmployeeDto } from "./dto/create-employee.dto";
import { UpdateEmployeeDto } from "./dto/update-employee.dto";

@Injectable()
export class EmployeesService {
  constructor(private prisma: PrismaService) {}

  private async nextEmployeeCode(): Promise<string> {
    const count = await this.prisma.employee.count();
    return `EMP${String(count + 1).padStart(3, "0")}`;
  }

  async findAll() {
    return this.prisma.employee.findMany({
      include: { department: true, designation: true },
      orderBy: { createdAt: "desc" },
    });
  }

  async findOne(id: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { id },
      include: { department: true, designation: true, manager: true, reports: true },
    });
    if (!employee) throw new NotFoundException("Employee not found");
    return employee;
  }

  async create(dto: CreateEmployeeDto) {
    // Single-company tool: attach every employee to the one company record.
    const company = await this.prisma.company.findFirst();
    if (!company) {
      throw new NotFoundException(
        "No company found. Run the database seed before creating employees.",
      );
    }

    const employeeCode = await this.nextEmployeeCode();

    return this.prisma.employee.create({
      data: {
        employeeCode,
        firstName: dto.firstName,
        lastName: dto.lastName,
        personalEmail: dto.personalEmail,
        phone: dto.phone,
        dateOfJoining: dto.dateOfJoining ? new Date(dto.dateOfJoining) : undefined,
        companyId: company.id,
        departmentId: dto.departmentId,
        designationId: dto.designationId,
        managerId: dto.managerId,
      },
    });
  }

  async update(id: string, dto: UpdateEmployeeDto) {
    await this.findOne(id);
    return this.prisma.employee.update({
      where: { id },
      data: {
        ...dto,
        dateOfJoining: dto.dateOfJoining ? new Date(dto.dateOfJoining) : undefined,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.employee.delete({ where: { id } });
    return { success: true };
  }
}
