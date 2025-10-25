"use client";

import { useState } from "react";

type Employee = {
  id: number;
  name: string;
  department: string;
  attendance: boolean;
};

export default function MarkAttendancePage() {
  // Mock data for employees
  const [employees, setEmployees] = useState<Employee[]>([
    { id: 1, name: "Ahmad Jamil", department: "Finance", attendance: false },
    { id: 2, name: "Sara Khan", department: "HR", attendance: false },
    { id: 3, name: "Ali Raza", department: "IT", attendance: false },
    { id: 4, name: "Maria Ali", department: "Operations", attendance: false },
  ]);

  // Handle checkbox change
  const toggleAttendance = (id: number) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id ? { ...emp, attendance: !emp.attendance } : emp
      )
    );
  };

  // Handle submit
  const handleSubmit = () => {
    const marked = employees.filter((emp) => emp.attendance);
    alert(`Attendance marked for: ${marked.map((e) => e.name).join(", ")}`);
    // Here you can send data to server via API
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Mark Attendance</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded shadow">
          <thead className="bg-orange-600 text-white">
            <tr>
              <th className="py-3 px-4 text-left">#</th>
              <th className="py-3 px-4 text-left">Employee Name</th>
              <th className="py-3 px-4 text-left">Department</th>
              <th className="py-3 px-4 text-center">Present</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp, index) => (
              <tr key={emp.id} className="border-b hover:bg-gray-50">
                <td className="py-3 px-4">{index + 1}</td>
                <td className="py-3 px-4">{emp.name}</td>
                <td className="py-3 px-4">{emp.department}</td>
                <td className="py-3 px-4 text-center">
                  <input
                    type="checkbox"
                    checked={emp.attendance}
                    onChange={() => toggleAttendance(emp.id)}
                    className="w-5 h-5 text-orange-600 rounded focus:ring-orange-500"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex justify-center">
        <button
          onClick={handleSubmit}
          className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded shadow font-semibold transition"
        >
          Mark Attendance
        </button>
      </div>
    </div>
  );
}
