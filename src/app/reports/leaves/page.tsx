"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Download, Search } from "lucide-react";

// Mock leave data (replace later with API or database)
const mockLeaveData = [
  {
    id: 1,
    employeeName: "Ali Khan",
    department: "Finance",
    leaveType: "Annual Leave",
    fromDate: "2024-07-10",
    toDate: "2024-07-15",
    totalDays: 5,
    status: "Approved",
  },
  {
    id: 2,
    employeeName: "Sara Ahmed",
    department: "HR",
    leaveType: "Sick Leave",
    fromDate: "2024-09-05",
    toDate: "2024-09-07",
    totalDays: 2,
    status: "Pending",
  },
  {
    id: 3,
    employeeName: "Usman Ali",
    department: "IT",
    leaveType: "Casual Leave",
    fromDate: "2024-06-20",
    toDate: "2024-06-22",
    totalDays: 2,
    status: "Rejected",
  },
  {
    id: 4,
    employeeName: "Fatima Noor",
    department: "Admin",
    leaveType: "Maternity Leave",
    fromDate: "2024-04-01",
    toDate: "2024-06-30",
    totalDays: 90,
    status: "Approved",
  },
];

export default function LeaveReportPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredLeaves = useMemo(() => {
    return mockLeaveData.filter((leave) =>
      leave.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      leave.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      leave.status.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  // Export to CSV
  const handleExport = () => {
    const csvRows = [
      ["ID", "Employee", "Department", "Leave Type", "From", "To", "Days", "Status"],
      ...filteredLeaves.map((l) => [
        l.id,
        l.employeeName,
        l.department,
        l.leaveType,
        l.fromDate,
        l.toDate,
        l.totalDays,
        l.status,
      ]),
    ];

    const csvContent = csvRows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "leave_report.csv";
    link.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-yellow-100 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-orange-600 mb-6">Leave Reports</h1>

        {/* Search and Export Controls */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2 w-1/2">
            <Search className="text-orange-600" />
            <Input
              placeholder="Search by employee, department, or status..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border-orange-300 focus:ring-orange-500"
            />
          </div>
          <Button
            onClick={handleExport}
            className="bg-orange-600 hover:bg-orange-700 text-white"
          >
            <Download className="mr-2 h-4 w-4" /> Export CSV
          </Button>
        </div>

        {/* Leave Table */}
        <div className="overflow-x-auto rounded-lg border border-orange-200">
          <Table>
            <TableHeader className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white">
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Employee</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Leave Type</TableHead>
                <TableHead>From</TableHead>
                <TableHead>To</TableHead>
                <TableHead>Days</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLeaves.length > 0 ? (
                filteredLeaves.map((leave) => (
                  <TableRow key={leave.id}>
                    <TableCell>{leave.id}</TableCell>
                    <TableCell>{leave.employeeName}</TableCell>
                    <TableCell>{leave.department}</TableCell>
                    <TableCell>{leave.leaveType}</TableCell>
                    <TableCell>{leave.fromDate}</TableCell>
                    <TableCell>{leave.toDate}</TableCell>
                    <TableCell>{leave.totalDays}</TableCell>
                    <TableCell
                      className={`font-semibold ${
                        leave.status === "Approved"
                          ? "text-green-600"
                          : leave.status === "Rejected"
                          ? "text-red-600"
                          : "text-yellow-600"
                      }`}
                    >
                      {leave.status}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-4 text-gray-500">
                    No leave records found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
