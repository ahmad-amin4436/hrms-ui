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

// Mock Payroll Data (replace later with database/API)
const mockPayrolls = [
  {
    id: 1,
    employeeName: "Ali Khan",
    department: "Finance",
    month: "September 2024",
    basicSalary: 85000,
    allowances: 10000,
    deductions: 5000,
  },
  {
    id: 2,
    employeeName: "Sara Ahmed",
    department: "HR",
    month: "September 2024",
    basicSalary: 92000,
    allowances: 8000,
    deductions: 4000,
  },
  {
    id: 3,
    employeeName: "Usman Ali",
    department: "IT",
    month: "September 2024",
    basicSalary: 115000,
    allowances: 12000,
    deductions: 6000,
  },
  {
    id: 4,
    employeeName: "Fatima Noor",
    department: "Admin",
    month: "September 2024",
    basicSalary: 78000,
    allowances: 7000,
    deductions: 3000,
  },
  {
    id: 5,
    employeeName: "Bilal Hussain",
    department: "Marketing",
    month: "September 2024",
    basicSalary: 89000,
    allowances: 9000,
    deductions: 3500,
  },
];

export default function PayrollReportPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPayrolls = useMemo(() => {
    return mockPayrolls.filter(
      (p) =>
        p.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.month.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  // Export to CSV
  const handleExport = () => {
    const csvRows = [
      ["ID", "Employee", "Department", "Month", "Basic Salary", "Allowances", "Deductions", "Net Pay"],
      ...filteredPayrolls.map((p) => [
        p.id,
        p.employeeName,
        p.department,
        p.month,
        p.basicSalary,
        p.allowances,
        p.deductions,
        p.basicSalary + p.allowances - p.deductions,
      ]),
    ];

    const csvContent = csvRows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "payroll_report.csv";
    link.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-yellow-100 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-orange-600 mb-6">Payroll Reports</h1>

        {/* Search and Export Controls */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2 w-1/2">
            <Search className="text-orange-600" />
            <Input
              placeholder="Search by employee, department, or month..."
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

        {/* Payroll Table */}
        <div className="overflow-x-auto rounded-lg border border-orange-200">
          <Table>
            <TableHeader className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white">
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Employee</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Month</TableHead>
                <TableHead>Basic Salary</TableHead>
                <TableHead>Allowances</TableHead>
                <TableHead>Deductions</TableHead>
                <TableHead>Net Pay</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPayrolls.length > 0 ? (
                filteredPayrolls.map((p) => {
                  const netPay = p.basicSalary + p.allowances - p.deductions;
                  return (
                    <TableRow key={p.id}>
                      <TableCell>{p.id}</TableCell>
                      <TableCell>{p.employeeName}</TableCell>
                      <TableCell>{p.department}</TableCell>
                      <TableCell>{p.month}</TableCell>
                      <TableCell>Rs. {p.basicSalary.toLocaleString()}</TableCell>
                      <TableCell>Rs. {p.allowances.toLocaleString()}</TableCell>
                      <TableCell>Rs. {p.deductions.toLocaleString()}</TableCell>
                      <TableCell className="font-semibold text-green-600">
                        Rs. {netPay.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-4 text-gray-500">
                    No payroll records found.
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
