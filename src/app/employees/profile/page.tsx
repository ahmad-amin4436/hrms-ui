"use client";

import Image from "next/image";
import { Mail, Phone, Briefcase, Trash2 } from "lucide-react";

export default function UserProfile() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="max-w-6xl w-full rounded-2xl shadow-lg overflow-hidden bg-white">
        {/* Header */}
        <div className="flex flex-col items-center bg-gradient-to-r from-orange-500 to-yellow-500 p-6">
          <h2 className="text-2xl font-bold text-white">User Profile</h2>
          <p className="text-white/90 text-sm">View and manage user details</p>
        </div>

        {/* Bar Beneath Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center bg-gradient-to-r from-orange-100 via-yellow-100 to-white p-4 border-b border-orange-200">
          {/* Profile Picture */}
          <div className="flex items-center gap-4">
            <Image
              src="/logo.png"
              alt="Profile"
              width={80}
              height={80}
              className="rounded-full border-4 border-orange-400 shadow-md object-cover"
            />
            <div>
              <h3 className="text-lg font-bold text-gray-800">John Doe</h3>
              <p className="text-sm text-gray-600">Administrator</p>
            </div>
          </div>

          {/* Remove Button */}
          <button
            onClick={() => alert("User removed (demo)")}
            className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg shadow-md hover:scale-105 hover:bg-red-600 transition-transform"
          >
            <Trash2 size={18} />
            Remove
          </button>
        </div>

        {/* Info Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-8">
          {/* Left Side */}
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-semibold text-gray-500">Full Name</h4>
              <p className="text-gray-800 font-medium">John Doe</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-500">User Role</h4>
              <p className="text-gray-800 font-medium">Administrator</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-500">Email Address</h4>
              <div className="flex items-center gap-2 text-gray-800">
                <Mail className="text-orange-500" size={18} />
                <p>johndoe@example.com</p>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-semibold text-gray-500">Job Title</h4>
              <div className="flex items-center gap-2 text-gray-800">
                <Briefcase className="text-orange-500" size={18} />
                <p>Software Engineer</p>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-500">Phone Number</h4>
              <div className="flex items-center gap-2 text-gray-800">
                <Phone className="text-orange-500" size={18} />
                <p>+1 234 567 890</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-4"></div>

        {/* Extended Profile Form */}
        <div className="px-10 py-8 bg-orange-50/40">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">
            Edit Profile Information
          </h3>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left column */}
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  defaultValue="John Doe"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  User Role
                </label>
                <input
                  type="text"
                  defaultValue="Administrator"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  defaultValue="johndoe@example.com"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
            </div>

            {/* Right column */}
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Job Title
                </label>
                <input
                  type="text"
                  defaultValue="Software Engineer"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Phone Number
                </label>
                <input
                  type="text"
                  defaultValue="+1 234 567 890"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Address
                </label>
                <input
                  type="text"
                  placeholder="Enter address"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="md:col-span-2 flex justify-end gap-4 mt-6">
              <button
                type="button"
                className="px-5 py-2 rounded-lg bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-semibold hover:opacity-90 transition"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

