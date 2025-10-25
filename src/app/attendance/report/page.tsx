"use client";

import { useState } from "react";

type AttendanceRecord = {
  id: number;
  name: string;
  department: string;
  daysPresent: number;
  daysAbsent: number;
};

export default function AttendanceReportPage() {
  // Mock attendance data
  const [records] = useState<AttendanceRecord[]>([
    { id: 1, name: "Ahmad Jamil", department: "Finance", daysPresent: 20, daysAbsent: 2 },
    { id: 2, name: "Sara Khan", department: "HR", daysPresent: 18, daysAbsent: 4 },
    { id: 3, name: "Ali Raza", department: "IT", daysPresent: 22, daysAbsent: 0 },
    { id: 4, name: "Maria Ali", department: "Operations", daysPresent: 19, daysAbsent: 3 },
  ]);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Attendance Report</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded shadow">
          <thead className="bg-orange-600 text-white">
            <tr>
              <th className="py-3 px-4 text-left">#</th>
              <th className="py-3 px-4 text-left">Employee Name</th>
              <th className="py-3 px-4 text-left">Department</th>
              <th className="py-3 px-4 text-center">Days Present</th>
              <th className="py-3 px-4 text-center">Days Absent</th>
              <th className="py-3 px-4 text-center">Attendance %</th>
            </tr>
          </thead>
          <tbody>
            {records.map((rec, index) => {
              const totalDays = rec.daysPresent + rec.daysAbsent;
              const attendancePercent = ((rec.daysPresent / totalDays) * 100).toFixed(1);

              return (
                <tr key={rec.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">{index + 1}</td>
                  <td className="py-3 px-4">{rec.name}</td>
                  <td className="py-3 px-4">{rec.department}</td>
                  <td className="py-3 px-4 text-center">{rec.daysPresent}</td>
                  <td className="py-3 px-4 text-center">{rec.daysAbsent}</td>
                  <td className="py-3 px-4 text-center">{attendancePercent}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
