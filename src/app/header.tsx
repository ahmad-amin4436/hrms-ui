"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  FaUserCog,
  FaCalendarCheck,
  FaUsers,
  FaMoneyCheckAlt,
  FaClipboardList,
  FaFileAlt,
} from "react-icons/fa";

export default function Header() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const handleMouseEnter = (menu: string) => setOpenDropdown(menu);
  const handleMouseLeave = () => setOpenDropdown(null);

  return (
    <header className="bg-gradient-to-r from-white via-orange-400 to-orange-600 shadow-lg">
      <nav className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <div className="flex items-center">
          <Image
            src="/logo.png"
            alt="HRMS Logo"
            width={90}   // Increased size
            height={90}  // Increased size
            className="rounded-full"
          />
        </div>

        {/* Navigation Menu */}
        <ul className="flex space-x-8 text-white font-medium relative">
          {/* Employees */}
          <li
            className="relative group p-5"
            onMouseEnter={() => handleMouseEnter("employees")}
            onMouseLeave={handleMouseLeave}
          >
            <button className="flex items-center space-x-2 hover:text-orange-700 transition">
              <FaUsers className="text-white text-lg" />
              <span>Employees</span>
            </button>
            {openDropdown === "employees" && (
              <ul className="absolute left-0 mt-2 w-52 bg-gradient-to-br from-orange-600 via-orange-500 to-orange-400 text-white shadow-lg rounded-lg transition-all duration-200 ease-out">
                <li>
                  <Link
                    href="/employees/add"
                    className="block px-4 py-2 hover:bg-orange-500 rounded-t-lg transition"
                  >
                    Add Employee
                  </Link>
                </li>
                <li>
                  <Link
                    href="/employees/list"
                    className="block px-4 py-2 hover:bg-orange-500 transition"
                  >
                    Employee List
                  </Link>
                </li>
                <li>
                  <Link
                    href="/employees/profile"
                    className="block px-4 py-2 hover:bg-orange-500 rounded-b-lg transition"
                  >
                    Employee Profile
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* Payroll */}
          <li
            className="relative group p-5"
            onMouseEnter={() => handleMouseEnter("payroll")}
            onMouseLeave={handleMouseLeave}
          >
            <button className="flex items-center space-x-2 hover:text-orange-700 transition">
              <FaMoneyCheckAlt className="text-white text-lg" />
              <span>Payroll</span>
            </button>
            {openDropdown === "payroll" && (
              <ul className="absolute left-0 mt-2 w-52 bg-gradient-to-br from-orange-600 via-orange-500 to-orange-400 text-white shadow-lg rounded-lg transition-all duration-200 ease-out">
                <li>
                  <Link
                    href="/payroll/generatepayslip"
                    className="block px-4 py-2 hover:bg-orange-500 rounded-t-lg transition"
                  >
                    Generate Payslip
                  </Link>
                </li>
                <li>
                  <Link
                    href="/payroll/payrollreport"
                    className="block px-4 py-2 hover:bg-orange-500 rounded-b-lg transition"
                  >
                    Payroll Report
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* Leaves */}
          <li
            className="relative group p-5"
            onMouseEnter={() => handleMouseEnter("leaves")}
            onMouseLeave={handleMouseLeave}
          >
            <button className="flex items-center space-x-2 hover:text-orange-700 transition">
              <FaClipboardList className="text-white text-lg" />
              <span>Leaves</span>
            </button>
            {openDropdown === "leaves" && (
              <ul className="absolute left-0 mt-2 w-52 bg-gradient-to-br from-orange-600 via-orange-500 to-orange-400 text-white shadow-lg rounded-lg transition-all duration-200 ease-out">
                <li>
                  <Link
                    href="/leaves/apply"
                    className="block px-4 py-2 hover:bg-orange-500 rounded-t-lg transition"
                  >
                    Apply Leave
                  </Link>
                </li>
                <li>
                  <Link
                    href="/leaves/approval"
                    className="block px-4 py-2 hover:bg-orange-500 rounded-b-lg transition"
                  >
                    Leave Approval
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* Reports */}
          <li
            className="relative group p-5"
            onMouseEnter={() => handleMouseEnter("reports")}
            onMouseLeave={handleMouseLeave}
          >
            <button className="flex items-center space-x-2 hover:text-orange-700 transition">
              <FaFileAlt className="text-white text-lg" />
              <span>Reports</span>
            </button>
            {openDropdown === "reports" && (
              <ul className="absolute left-0 mt-2 w-56 bg-gradient-to-br from-orange-600 via-orange-500 to-orange-400 text-white shadow-lg rounded-lg transition-all duration-200 ease-out">
                <li>
                  <Link
                    href="/reports/employees"
                    className="block px-4 py-2 hover:bg-orange-500 rounded-t-lg transition"
                  >
                    Employee Report
                  </Link>
                </li>
                <li>
                  <Link
                    href="/reports/leaves"
                    className="block px-4 py-2 hover:bg-orange-500 transition"
                  >
                    Leave Report
                  </Link>
                </li>
                <li>
                  <Link
                    href="/reports/payroll"
                    className="block px-4 py-2 hover:bg-orange-500 rounded-b-lg transition"
                  >
                    Payroll Report
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* Attendance */}
          <li
            className="relative group p-5"
            onMouseEnter={() => handleMouseEnter("attendance")}
            onMouseLeave={handleMouseLeave}
          >
            <button className="flex items-center space-x-2 hover:text-orange-700 transition">
              <FaCalendarCheck className="text-white text-lg" />
              <span>Attendance</span>
            </button>
            {openDropdown === "attendance" && (
              <ul className="absolute left-0 mt-2 w-52 bg-gradient-to-br from-orange-600 via-orange-500 to-orange-400 text-white shadow-lg rounded-lg transition-all duration-200 ease-out">
                <li>
                  <Link
                    href="/attendance/mark"
                    className="block px-4 py-2 hover:bg-orange-500 rounded-t-lg transition"
                  >
                    Mark Attendance
                  </Link>
                </li>
                <li>
                  <Link
                    href="/attendance/report"
                    className="block px-4 py-2 hover:bg-orange-500 rounded-b-lg transition"
                  >
                    Attendance Report
                  </Link>
                </li>
              </ul>
            )}
          </li>
{/* Departments */}
<li className="relative group flex items-center gap-2 p-4 hover:bg-orange-500 rounded-lg transition">
  <FaUserCog className="text-white text-lg group-hover:rotate-12 transition-transform" />
  <Link
    href="/departments"
    className="text-white text-sm font-medium group-hover:text-black transition-colors"
  >
    Department
  </Link>
</li>


          {/* Settings */}
          <li
            className="relative group p-5"
            onMouseEnter={() => handleMouseEnter("settings")}
            onMouseLeave={handleMouseLeave}
          >
            <button className="flex items-center space-x-2 hover:text-orange-700 transition">
              <FaUserCog className="text-white text-lg" />
              <span>Settings</span>
            </button>
            {openDropdown === "settings" && (
              <ul className="absolute left-0 mt-2 w-52 bg-gradient-to-br from-orange-600 via-orange-500 to-orange-400 text-white shadow-lg rounded-lg transition-all duration-200 ease-out">
                <li>
                  <Link
                    href="/settings/profile"
                    className="block px-4 py-2 hover:bg-orange-500 rounded-t-lg transition"
                  >
                    Profile Settings
                  </Link>
                </li>
                <li>
                  <Link
                    href="/settings/preferences"
                    className="block px-4 py-2 hover:bg-orange-500 rounded-b-lg transition"
                  >
                    Preferences
                  </Link>
                </li>
              </ul>
            )}
          </li>
        </ul>
      </nav>
    </header>
  );
}
