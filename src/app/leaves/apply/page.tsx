"use client"

import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"

export default function ApplyLeavePage() {
  const [formData, setFormData] = useState({
    employeeId: "",
    employeeName: "",
    department: "",
    leaveType: "",
    startDate: "",
    endDate: "",
    reason: "",
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const response = await fetch("https://localhost:7137/api/Leave/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "*/*",
        },
        body: JSON.stringify({
          employeeName: formData.employeeName,
          employeeId: formData.employeeId,
          department: formData.department,
          leaveType: formData.leaveType,
          startDate: formData.startDate,
          endDate: formData.endDate,
          reason: formData.reason,
        }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result = await response.json()
      alert(
        `✅ ${result.message}\n\nLeave ID: ${result.totalApplications}\nEmployee: ${result.leaveDetails.employeeName}`
      )

      // Clear form
      setFormData({
        employeeId: "",
        employeeName: "",
        department: "",
        leaveType: "",
        startDate: "",
        endDate: "",
        reason: "",
      })
    } catch (error) {
      console.error("Error submitting leave:", error)
      alert("❌ Failed to submit leave application. Check console for details.")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-100 via-orange-100 to-yellow-50 p-8">
      <div className="max-w-3xl mx-auto">
        <Card className="shadow-lg border border-orange-300">
          <CardHeader className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-t-lg">
            <CardTitle className="text-center text-2xl font-bold">
              Apply Leave
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-6 mt-4">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Employee Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Employee ID</Label>
                  <Input
                    name="employeeId"
                    value={formData.employeeId}
                    onChange={handleChange}
                    placeholder="EMP001"
                    className="border-gray-300 focus-visible:ring-orange-400"
                  />
                </div>

                <div>
                  <Label>Employee Name</Label>
                  <Input
                    name="employeeName"
                    value={formData.employeeName}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="border-gray-300 focus-visible:ring-orange-400"
                  />
                </div>

                <div>
                  <Label>Department</Label>
                  <Input
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    placeholder="Finance"
                    className="border-gray-300 focus-visible:ring-orange-400"
                  />
                </div>

                <div>
                  <Label>Leave Type</Label>
                  <select
                    name="leaveType"
                    value={formData.leaveType}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-md p-2 focus-visible:ring-orange-400"
                  >
                    <option value="">Select Leave Type</option>
                    <option value="Annual Leave">Annual Leave</option>
                    <option value="Sick Leave">Sick Leave</option>
                    <option value="Casual Leave">Casual Leave</option>
                    <option value="Maternity Leave">Maternity Leave</option>
                    <option value="Unpaid Leave">Unpaid Leave</option>
                  </select>
                </div>
              </div>

              <Separator className="my-4" />

              {/* Leave Dates */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Start Date</Label>
                  <Input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    className="border-gray-300 focus-visible:ring-orange-400"
                  />
                </div>

                <div>
                  <Label>End Date</Label>
                  <Input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    className="border-gray-300 focus-visible:ring-orange-400"
                  />
                </div>
              </div>

              {/* Reason */}
              <div>
                <Label>Reason for Leave</Label>
                <Textarea
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  placeholder="Explain reason for leave..."
                  className="border-gray-300 focus-visible:ring-orange-400"
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-end">
                <Button
                  type="submit"
                  className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-semibold px-6 py-2 rounded-lg shadow-md hover:opacity-90"
                >
                  Submit Leave Application
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
