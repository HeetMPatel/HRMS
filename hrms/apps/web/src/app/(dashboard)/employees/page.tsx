"use client";

import { FormEvent, useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { EmployeeDto } from "@hrms/types";

interface DepartmentOption {
  id: string;
  name: string;
  designations: { id: string; title: string }[];
}

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<EmployeeDto[]>([]);
  const [departments, setDepartments] = useState<DepartmentOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  async function loadData() {
    setLoading(true);
    const [empRes, deptRes] = await Promise.all([
      api.get("/employees"),
      api.get("/departments"),
    ]);
    setEmployees(empRes.data);
    setDepartments(deptRes.data);
    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink">Employees</h1>
          <p className="mt-1 text-sm text-muted">
            {loading ? "Loading…" : `${employees.length} people across the company`}
          </p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm((v) => !v)}>
          {showForm ? "Cancel" : "Add employee"}
        </button>
      </div>

      {showForm && (
        <AddEmployeeForm
          departments={departments}
          onCreated={() => {
            setShowForm(false);
            loadData();
          }}
        />
      )}

      <div className="mt-6 card overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-paper text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">Employee</th>
              <th className="px-4 py-3 font-medium">Code</th>
              <th className="px-4 py-3 font-medium">Department</th>
              <th className="px-4 py-3 font-medium">Designation</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              <tr>
                <td className="px-4 py-6 text-muted" colSpan={5}>
                  Loading…
                </td>
              </tr>
            ) : employees.length === 0 ? (
              <tr>
                <td className="px-4 py-6 text-muted" colSpan={5}>
                  No employees yet. Add your first one above.
                </td>
              </tr>
            ) : (
              employees.map((emp: any) => (
                <tr key={emp.id}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-light text-xs font-semibold text-accent-dark">
                        {emp.firstName[0]}
                        {emp.lastName[0]}
                      </span>
                      <span className="font-medium text-ink">
                        {emp.firstName} {emp.lastName}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted">{emp.employeeCode}</td>
                  <td className="px-4 py-3 text-muted">
                    {emp.department?.name ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {emp.designation?.title ?? "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-accent-light px-2 py-0.5 text-xs font-medium text-accent-dark">
                      {emp.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AddEmployeeForm({
  departments,
  onCreated,
}: {
  departments: DepartmentOption[];
  onCreated: () => void;
}) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [personalEmail, setPersonalEmail] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [designationId, setDesignationId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const designations =
    departments.find((d) => d.id === departmentId)?.designations ?? [];

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await api.post("/employees", {
        firstName,
        lastName,
        personalEmail: personalEmail || undefined,
        departmentId: departmentId || undefined,
        designationId: designationId || undefined,
      });
      onCreated();
    } catch {
      setError("Couldn't add this employee. Check the fields and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 card grid grid-cols-1 gap-4 p-6 sm:grid-cols-2">
      <div>
        <label className="label">First name</label>
        <input
          className="input"
          required
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
      </div>
      <div>
        <label className="label">Last name</label>
        <input
          className="input"
          required
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
      </div>
      <div>
        <label className="label">Personal email</label>
        <input
          type="email"
          className="input"
          value={personalEmail}
          onChange={(e) => setPersonalEmail(e.target.value)}
        />
      </div>
      <div>
        <label className="label">Department</label>
        <select
          className="input"
          value={departmentId}
          onChange={(e) => {
            setDepartmentId(e.target.value);
            setDesignationId("");
          }}
        >
          <option value="">Unassigned</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="label">Designation</label>
        <select
          className="input"
          value={designationId}
          onChange={(e) => setDesignationId(e.target.value)}
          disabled={!departmentId}
        >
          <option value="">Unassigned</option>
          {designations.map((d) => (
            <option key={d.id} value={d.id}>
              {d.title}
            </option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2 flex items-center gap-3">
        <button type="submit" disabled={submitting} className="btn-primary">
          {submitting ? "Adding…" : "Add employee"}
        </button>
        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>
    </form>
  );
}
