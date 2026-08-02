"use client";

import { FormEvent, useEffect, useState } from "react";
import { api } from "@/lib/api";

interface Department {
  id: string;
  name: string;
  designations: { id: string; title: string }[];
  _count: { employees: number };
}

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function loadData() {
    setLoading(true);
    const { data } = await api.get("/departments");
    setDepartments(data);
    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/departments", { name });
      setName("");
      loadData();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-ink">Departments</h1>
      <p className="mt-1 text-sm text-muted">
        {loading ? "Loading…" : `${departments.length} departments`}
      </p>

      <form onSubmit={handleSubmit} className="mt-6 flex max-w-md gap-3">
        <input
          className="input"
          placeholder="e.g. Engineering"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit" disabled={submitting} className="btn-primary whitespace-nowrap">
          {submitting ? "Adding…" : "Add department"}
        </button>
      </form>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          <p className="text-sm text-muted">Loading…</p>
        ) : departments.length === 0 ? (
          <p className="text-sm text-muted">No departments yet.</p>
        ) : (
          departments.map((dept) => (
            <div key={dept.id} className="card p-5">
              <h2 className="font-display text-base font-semibold text-ink">
                {dept.name}
              </h2>
              <p className="mt-1 text-sm text-muted">
                {dept._count.employees} employee{dept._count.employees === 1 ? "" : "s"}
              </p>
              {dept.designations.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {dept.designations.map((d) => (
                    <li
                      key={d.id}
                      className="rounded-full bg-paper px-2 py-0.5 text-xs text-muted"
                    >
                      {d.title}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
