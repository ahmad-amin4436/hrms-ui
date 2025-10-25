"use client";

import DepartmentForm from "@/components/Department/DepartmentForm";
// import DepartmentTable from "@/components/Department/DepartmentTable";

export default function AddDepartmentPage() {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Add Department</h1>

      <DepartmentForm />
      {/* <DepartmentTable /> */}
    </div>
  );
}
