"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export default function GeneratePayslipPage() {
  const [formData, setFormData] = useState({
    employeeName: "",
    employeeId: "",
    department: "",
    designation: "",
    payPeriod: "",
    basicSalary: "",
    allowances: "",
    deductions: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const calculateNetPay = () => {
    const basic = parseFloat(formData.basicSalary) || 0
    const allow = parseFloat(formData.allowances) || 0
    const deduc = parseFloat(formData.deductions) || 0
    return basic + allow - deduc
  }

 const handleGenerate = async () => {
  const netPay = calculateNetPay()

  const payload = {
    ...formData,
    netPay: netPay,
    createdAt: new Date().toISOString(),
  }

  try {
    const response = await fetch("https://localhost:7137/api/PaySlips", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        accept: "text/plain",
      },
      body: JSON.stringify(payload),
    })

    if (response.ok) {
      const data = await response.text()
      alert(`✅ Payslip saved for ${formData.employeeName}\nNet Pay: Rs. ${netPay.toLocaleString()}`)
      console.log("Server Response:", data)
    } else {
      const errorText = await response.text()
      alert(`❌ Error saving payslip:\n${errorText}`)
    }
  } catch (error) {
    console.error("Error:", error)
    alert("⚠️ Failed to connect to API. Is your .NET server running?")
  }
}


  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-100 via-orange-100 to-yellow-50 p-8">
      <div className="max-w-4xl mx-auto">
        <Card className="shadow-lg border border-orange-300">
          <CardHeader className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-t-lg">
            <CardTitle className="text-center text-2xl font-bold">Generate Payslip</CardTitle>
          </CardHeader>

          <CardContent className="space-y-6 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Employee Name</Label>
                <Input name="employeeName" value={formData.employeeName} onChange={handleChange} placeholder="John Doe" />
              </div>
              <div>
                <Label>Employee ID</Label>
                <Input name="employeeId" value={formData.employeeId} onChange={handleChange} placeholder="EMP001" />
              </div>
              <div>
                <Label>Department</Label>
                <Input name="department" value={formData.department} onChange={handleChange} placeholder="Finance" />
              </div>
              <div>
                <Label>Designation</Label>
                <Input name="designation" value={formData.designation} onChange={handleChange} placeholder="Account Officer" />
              </div>
              <div>
                <Label>Pay Period</Label>
                <Input name="payPeriod" value={formData.payPeriod} onChange={handleChange} placeholder="September 2025" />
              </div>
            </div>

            <Separator className="my-6" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label>Basic Salary (Rs)</Label>
                <Input name="basicSalary" type="number" value={formData.basicSalary} onChange={handleChange} placeholder="50000" />
              </div>
              <div>
                <Label>Total Allowances (Rs)</Label>
                <Input name="allowances" type="number" value={formData.allowances} onChange={handleChange} placeholder="10000" />
              </div>
              <div>
                <Label>Total Deductions (Rs)</Label>
                <Input name="deductions" type="number" value={formData.deductions} onChange={handleChange} placeholder="3000" />
              </div>
            </div>

            <Separator className="my-6" />

            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold text-gray-800">Net Pay:</h2>
                <p className="text-2xl font-bold text-orange-600">
                  Rs. {calculateNetPay().toLocaleString()}
                </p>
              </div>
              <Button
                onClick={handleGenerate}
                className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-semibold px-6 py-2 rounded-lg shadow-md hover:opacity-90"
              >
                Generate Payslip
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
