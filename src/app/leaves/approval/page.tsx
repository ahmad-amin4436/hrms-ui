"use client"

import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

type LeaveRequest = {
  id: number
  employeeId: string
  employeeName: string
  department: string
  leaveType: string
  startDate: string
  endDate: string
  reason: string
  status: "Pending" | "Approved" | "Rejected"
}

export default function LeaveApprovalPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [requests, setRequests] = useState<LeaveRequest[]>([
    {
      id: 1,
      employeeId: "EMP001",
      employeeName: "John Doe",
      department: "Finance",
      leaveType: "Annual Leave",
      startDate: "2025-09-10",
      endDate: "2025-09-15",
      reason: "Family trip",
      status: "Pending",
    },
    {
      id: 2,
      employeeId: "EMP002",
      employeeName: "Sara Khan",
      department: "HR",
      leaveType: "Sick Leave",
      startDate: "2025-09-20",
      endDate: "2025-09-22",
      reason: "Flu and rest",
      status: "Approved",
    },
    {
      id: 3,
      employeeId: "EMP003",
      employeeName: "Ali Raza",
      department: "IT",
      leaveType: "Casual Leave",
      startDate: "2025-09-25",
      endDate: "2025-09-26",
      reason: "Personal work",
      status: "Pending",
    },
  ])

  const handleAction = (id: number, newStatus: "Approved" | "Rejected") => {
    setRequests((prev) =>
      prev.map((req) =>
        req.id === id ? { ...req, status: newStatus } : req
      )
    )
    alert(`Leave request #${id} has been ${newStatus}`)
  }

  const filteredRequests = requests.filter((req) =>
    req.employeeName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-100 via-orange-100 to-yellow-50 p-8">
      <div className="max-w-6xl mx-auto">
        <Card className="shadow-lg border border-orange-300">
          <CardHeader className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-t-lg">
            <CardTitle className="text-center text-2xl font-bold">Leave Approval</CardTitle>
          </CardHeader>

          <CardContent className="space-y-6 mt-4">
            {/* Search Bar */}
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
                    <th className="px-4 py-2">Leave Type</th>
                    <th className="px-4 py-2">Start</th>
                    <th className="px-4 py-2">End</th>
                    <th className="px-4 py-2">Reason</th>
                    <th className="px-4 py-2">Status</th>
                    <th className="px-4 py-2 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRequests.length > 0 ? (
                    filteredRequests.map((req, index) => (
                      <tr key={req.id} className="border-t hover:bg-orange-50">
                        <td className="px-4 py-2">{index + 1}</td>
                        <td className="px-4 py-2">{req.employeeId}</td>
                        <td className="px-4 py-2">{req.employeeName}</td>
                        <td className="px-4 py-2">{req.department}</td>
                        <td className="px-4 py-2">{req.leaveType}</td>
                        <td className="px-4 py-2">{req.startDate}</td>
                        <td className="px-4 py-2">{req.endDate}</td>
                        <td className="px-4 py-2">{req.reason}</td>
                        <td
                          className={`px-4 py-2 font-semibold ${
                            req.status === "Approved"
                              ? "text-green-600"
                              : req.status === "Rejected"
                              ? "text-red-600"
                              : "text-orange-600"
                          }`}
                        >
                          {req.status}
                        </td>
                        <td className="px-4 py-2 text-center space-x-2">
                          <Button
                            disabled={req.status !== "Pending"}
                            onClick={() => handleAction(req.id, "Approved")}
                            className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md text-xs"
                          >
                            Approve
                          </Button>
                          <Button
                            disabled={req.status !== "Pending"}
                            onClick={() => handleAction(req.id, "Rejected")}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-xs"
                          >
                            Reject
                          </Button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={10} className="text-center py-6 text-gray-500">
                        No leave requests found.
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
