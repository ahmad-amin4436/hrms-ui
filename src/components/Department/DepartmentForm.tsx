"use client";

import { useState, ChangeEvent, FormEvent } from "react";

export interface Department {
  departmentName: string;
  status: string;
  createdBy: number; // Use bigint for large IDs
}

interface DepartmentFormProps {
  onSaved?: (department: Department) => void;
}

export default function DepartmentForm({ onSaved }: DepartmentFormProps) {
  const [form, setForm] = useState<Department>({
    departmentName: "",
    status: "",
    createdBy: 1002, // Example fixed creator ID (use dynamic later)
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔹 Handle input/select change
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "createdBy" ? BigInt(value) : value,
    }));
  };

  // 🔹 Validate form before submission
  const validate = (): string | null => {
    if (!form.departmentName.trim()) return "Department Name is required.";
    if (!form.status.trim()) return "Please select a Status.";
    return null;
  };

  // 🔹 Submit form
const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setError("");

  const validationError = validate();
  if (validationError) {
    setError(validationError);
    return;
  }

  setLoading(true);
  try {
    const payload = {
      departmentName: form.departmentName,
      isActive: form.status === "Active" ? 1 : 0,
      createdBy: 1002,
    };

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}api/Department`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await res.json(); // read backend response (message + data)

    if (!res.ok) {
      // backend might send 400/500 with a message
      throw new Error(result.message || "Failed to save department");
    }

    // ✅ success case
    alert(result.message || "Department saved successfully!");

    if (onSaved) onSaved(result.data);

    // reset form
    setForm({ departmentName: "", status: "", createdBy: 1002 });
  } catch (err: any) {
    setError(err.message || "An unexpected error occurred.");
  } finally {
    setLoading(false);
  }
};

  // 🔹 Reset Form
  const handleReset = () => {
    setForm({
      departmentName: "",
      status: "",
      createdBy: 1002,
    });
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-4 rounded shadow">
      {error && <div className="text-red-600 font-medium">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Department Name */}
        <div>
          <label className="block text-sm font-medium">Department Name *</label>
          <input
            name="departmentName"
            value={form.departmentName}
            onChange={handleChange}
            required
            className="mt-1 block w-full border rounded px-2 py-1"
            placeholder="Enter department name"
          />
        </div>

        {/* Status Dropdown */}
        <div>
          <label className="block text-sm font-medium">Status *</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            required
            className="mt-1 block w-full border rounded px-2 py-1 bg-white"
          >
            <option value="">Select Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-60"
        >
          {loading ? "Saving..." : "Add Department"}
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="px-4 py-2 border rounded"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
