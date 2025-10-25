"use client";

import { FaUsers, FaClipboardList, FaMoneyBill, FaCalendarAlt } from "react-icons/fa";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { month: "Jan", employees: 40 },
  { month: "Feb", employees: 45 },
  { month: "Mar", employees: 50 },
  { month: "Apr", employees: 55 },
  { month: "May", employees: 60 },
  { month: "Jun", employees: 65 },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center"> Dashboard</h1>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded shadow flex items-center justify-between">
          <div>
            <h3 className="text-gray-500">Total Employees</h3>
            <p className="text-2xl font-bold">120</p>
          </div>
          <FaUsers className="text-orange-600 text-3xl" />
        </div>

        <div className="bg-white p-6 rounded shadow flex items-center justify-between">
          <div>
            <h3 className="text-gray-500">Payroll</h3>
            <p className="text-2xl font-bold">$50,000</p>
          </div>
          <FaMoneyBill className="text-orange-600 text-3xl" />
        </div>

        <div className="bg-white p-6 rounded shadow flex items-center justify-between">
          <div>
            <h3 className="text-gray-500">Leaves Pending</h3>
            <p className="text-2xl font-bold">12</p>
          </div>
          <FaCalendarAlt className="text-orange-600 text-3xl" />
        </div>

        <div className="bg-white p-6 rounded shadow flex items-center justify-between">
          <div>
            <h3 className="text-gray-500">Tasks</h3>
            <p className="text-2xl font-bold">24</p>
          </div>
          <FaClipboardList className="text-orange-600 text-3xl" />
        </div>
      </div>

      {/* Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Attendance Section */}
        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-gray-700 font-semibold mb-4">Attendance</h3>
          <p className="text-gray-500">Monthly attendance data will appear here.</p>
        </div>

        {/* Payroll Section */}
        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-gray-700 font-semibold mb-4">Payroll</h3>
          <p className="text-gray-500">Payroll summary and details will appear here.</p>
        </div>

        {/* Employees Section */}
        <div className="bg-white p-6 rounded shadow md:col-span-2">
          <h3 className="text-gray-700 font-semibold mb-4">Employee Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="employees" stroke="#f97316" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
