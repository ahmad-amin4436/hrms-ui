"use client";

import { useState, ChangeEvent } from "react";
import Image from "next/image";

export default function ProfileSettingsPage() {
  const [profile, setProfile] = useState({
    name: "Ahmad Jamil",
    email: "ahmad.jamil@example.com",
    department: "Finance",
    role: "Manager",
  });

  const [profileImage, setProfileImage] = useState<string | null>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => setProfileImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const response = await fetch("https://localhost:7137/api/ProfileSettings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "*/*",
      },
      body: JSON.stringify({
        name: profile.name,
        email: profile.email,
        department: profile.department,
        designation: profile.role, // ✅ map your "role" field to "designation"
        phoneNumber: "0312345678", // optional static or state variable
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to save profile");
    }

    const data = await response.json();
    alert(`✅ ${data.message}`);
    console.log("Saved profile:", data);
  } catch (error) {
    console.error("Error:", error);
    alert("❌ Failed to save profile settings");
  }
};


  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Profile Settings</h1>

      <div className="max-w-3xl mx-auto bg-white p-8 rounded shadow">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Profile Image */}
          <div className="flex flex-col items-center">
            <div className="w-32 h-32 mb-4 relative">
              {profileImage ? (
                <Image
                  src={profileImage}
                  alt="Profile"
                  fill
                  className="rounded-full object-cover"
                />
              ) : (
                <Image
                  src="/logo.png"
                  alt="Profile"
                  fill
                  className="rounded-full object-cover"
                />
              )}
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="text-sm text-gray-600"
            />
          </div>

          {/* Name */}
          <div>
            <label className="block text-gray-700 mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
              required
            />
          </div>

          {/* Department */}
          <div>
            <label className="block text-gray-700 mb-2">Department</label>
            <select
              name="department"
              value={profile.department}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
              required
            >
              <option value="Finance">Finance</option>
              <option value="HR">HR</option>
              <option value="IT">IT</option>
              <option value="Operations">Operations</option>
            </select>
          </div>

          {/* Role */}
          <div>
            <label className="block text-gray-700 mb-2">Role</label>
            <input
              type="text"
              name="role"
              value={profile.role}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
              required
            />
          </div>

          {/* Save Button */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded shadow font-semibold transition"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
