"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import type { DepartmentDto, EmployeeDto } from "@hrms/types";

export default function DashboardPage() {
  const { user } = useAuth();
  const [employees, setEmployees] = useState<EmployeeDto[]>([]);
  const [departments, setDepartments] = useState<DepartmentDto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get("/employees"), api.get("/departments")])
      .then(([empRes, deptRes]) => {
        setEmployees(empRes.data);
        setDepartments(deptRes.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const activeCount = employees.filter((e) => e.status === "ACTIVE").length;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-ink">
        Welcome back{user ? `, ${user.email.split("@")[0]}` : ""}
      </h1>
      <p className="mt-1 text-sm text-muted">
        Here&apos;s what&apos;s going on across the company today.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total employees" value={loading ? "—" : employees.length} />
        <StatCard label="Active employees" value={loading ? "—" : activeCount} />
        <StatCard label="Departments" value={loading ? "—" : departments.length} />
      </div>

      <div className="mt-8 card p-6">
        <h2 className="font-display text-base font-semibold text-ink">
          Recently added employees
        </h2>
        {loading ? (
          <p className="mt-4 text-sm text-muted">Loading…</p>
        ) : employees.length === 0 ? (
          <p className="mt-4 text-sm text-muted">
            No employees yet. Add your first one from the Employees page.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-border">
            {employees.slice(0, 5).map((emp) => (
              <li key={emp.id} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-light text-xs font-semibold text-accent-dark">
                    {emp.firstName[0]}
                    {emp.lastName[0]}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-ink">
                      {emp.firstName} {emp.lastName}
                    </p>
                    <p className="text-xs text-muted">{emp.employeeCode}</p>
                  </div>
                </div>
                <span className="text-xs text-muted">{emp.status}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="card p-6">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-2 font-display text-3xl font-semibold text-ink">{value}</p>
    </div>
  );
}
