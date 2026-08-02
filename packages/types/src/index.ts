export type UserRole = "ADMIN" | "HR" | "MANAGER" | "EMPLOYEE";

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  employeeId: string | null;
}

export interface EmployeeDto {
  id: string;
  employeeCode: string;
  firstName: string;
  lastName: string;
  personalEmail: string | null;
  phone: string | null;
  status: "ACTIVE" | "ON_LEAVE" | "RESIGNED" | "TERMINATED";
  departmentId: string | null;
  designationId: string | null;
  managerId: string | null;
  dateOfJoining: string;
}

export interface DepartmentDto {
  id: string;
  name: string;
}

export interface DesignationDto {
  id: string;
  title: string;
  departmentId: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
}
