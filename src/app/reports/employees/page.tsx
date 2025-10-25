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

// Mock data (replace with API or database fetch)
const mockEmployees = [
  { id: 1, name: "Ali Khan", department: "Finance", designation: "Accountant", salary: 85000, joiningDate: "2021-05-01" },
  { id: 2, name: "Sara Ahmed", department: "HR", designation: "HR Officer", salary: 92000, joiningDate: "2020-10-10" },
  { id: 3, name: "Usman Ali", department: "IT", designation: "Software Engineer", salary: 115000, joiningDate: "2022-01-15" },
  { id: 4, name: "Fatima Noor", department: "Admin", designation: "Coordinator", salary: 78000, joiningDate: "2019-07-25" },
  { id: 5, name: "Bilal Hussain", department: "Marketing", designation: "Executive", salary: 89000, joiningDate: "2021-03-18" },
];

export default function EmployeeReportPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredEmployees = useMemo(() => {
    return mockEmployees.filter((emp) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  // Export to CSV
  const handleExport = () => {
    const csvRows = [
      ["ID", "Name", "Department", "Designation", "Salary", "Joining Date"],
      ...filteredEmployees.map(emp => [
        emp.id, emp.name, emp.department, emp.designation, emp.salary, emp.joiningDate
      ])
    ];

    const csvContent = csvRows.map(row => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "employee_report.csv";
    link.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-yellow-100 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-orange-600 mb-6">Employee Report</h1>

        {/* Search and Export Controls */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2 w-1/2">
            <Search className="text-orange-600" />
            <Input
              placeholder="Search by name or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border-orange-300 focus:ring-orange-500"
            />
          </div>
          <Button onClick={handleExport} className="bg-orange-600 hover:bg-orange-700 text-white">
            <Download className="mr-2 h-4 w-4" /> Export CSV
          </Button>
        </div>

        {/* Employee Table */}
        <div className="overflow-x-auto rounded-lg border border-orange-200">
          <Table>
            <TableHeader className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white">
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Designation</TableHead>
                <TableHead>Salary</TableHead>
                <TableHead>Joining Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((emp) => (
                  <TableRow key={emp.id}>
                    <TableCell>{emp.id}</TableCell>
                    <TableCell>{emp.name}</TableCell>
                    <TableCell>{emp.department}</TableCell>
                    <TableCell>{emp.designation}</TableCell>
                    <TableCell>Rs. {emp.salary.toLocaleString()}</TableCell>
                    <TableCell>{emp.joiningDate}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-4 text-gray-500">
                    No employees found.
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
