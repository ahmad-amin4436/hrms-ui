"use client"

import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

type PayrollRecord = {
  id: number
  employeeId: string
  employeeName: string
  department: string
  payPeriod: string
  grossSalary: number
  deductions: number
  netPay: number
}

export default function PayrollReportPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [monthFilter, setMonthFilter] = useState("")
  const [records] = useState<PayrollRecord[]>([
    {
      id: 1,
      employeeId: "EMP001",
      employeeName: "John Doe",
      department: "Finance",
      payPeriod: "September 2025",
      grossSalary: 65000,
      deductions: 3000,
      netPay: 62000,
    },
    {
      id: 2,
      employeeId: "EMP002",
      employeeName: "Sara Khan",
      department: "HR",
      payPeriod: "September 2025",
      grossSalary: 60000,
      deductions: 2000,
      netPay: 58000,
    },
    {
      id: 3,
      employeeId: "EMP003",
      employeeName: "Ali Raza",
      department: "IT",
      payPeriod: "August 2025",
      grossSalary: 75000,
      deductions: 5000,
      netPay: 70000,
    },
  ])

  const filteredRecords = records.filter(
    (record) =>
      record.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (monthFilter === "" || record.payPeriod.toLowerCase().includes(monthFilter.toLowerCase()))
  )

  const handleDownload = async () => {
    alert("Download functionality will generate PDF or CSV report soon!")
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-100 via-orange-100 to-yellow-50 p-8">
      <div className="max-w-6xl mx-auto">
        <Card className="shadow-lg border border-orange-300">
          <CardHeader className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-t-lg">
            <CardTitle className="text-center text-2xl font-bold">Payroll Reports</CardTitle>
          </CardHeader>

          <CardContent className="space-y-6 mt-4">
            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-4 w-full md:w-1/2">
                <Label className="text-gray-700">Search</Label>
                <Input
                  placeholder="Search by employee name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border-gray-300 focus-visible:ring-orange-400"
                />
              </div>

              <div className="flex items-center gap-4 w-full md:w-1/3">
                <Label className="text-gray-700">Month</Label>
                <Input
                  placeholder="e.g. September 2025"
                  value={monthFilter}
                  onChange={(e) => setMonthFilter(e.target.value)}
                  className="border-gray-300 focus-visible:ring-orange-400"
                />
              </div>

              <Button
                onClick={handleDownload}
                className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-semibold shadow-md hover:opacity-90"
              >
                Download Report
              </Button>
            </div>

            <Separator className="my-4" />

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm text-left border border-orange-300 bg-white rounded-lg shadow-md">
                <thead className="bg-gradient-to-r from-orange-400 to-yellow-400 text-white">
                  <tr>
                    <th className="px-4 py-2">#</th>
                    <th className="px-4 py-2">Employee ID</th>
                    <th className="px-4 py-2">Name</th>
                    <th className="px-4 py-2">Department</th>
                    <th className="px-4 py-2">Pay Period</th>
                    <th className="px-4 py-2">Gross Salary (Rs)</th>
                    <th className="px-4 py-2">Deductions (Rs)</th>
                    <th className="px-4 py-2">Net Pay (Rs)</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.length > 0 ? (
                    filteredRecords.map((record, index) => (
                      <tr key={record.id} className="border-t hover:bg-orange-50">
                        <td className="px-4 py-2">{index + 1}</td>
                        <td className="px-4 py-2">{record.employeeId}</td>
                        <td className="px-4 py-2">{record.employeeName}</td>
                        <td className="px-4 py-2">{record.department}</td>
                        <td className="px-4 py-2">{record.payPeriod}</td>
                        <td className="px-4 py-2">{record.grossSalary.toLocaleString()}</td>
                        <td className="px-4 py-2 text-red-500">{record.deductions.toLocaleString()}</td>
                        <td className="px-4 py-2 font-semibold text-green-600">
                          {record.netPay.toLocaleString()}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={8} className="text-center py-6 text-gray-500">
                        No records found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
