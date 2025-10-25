"use client";

import { useState, ChangeEvent } from "react";

export default function PreferencesPage() {
  const [preferences, setPreferences] = useState({
    notifications: true,
    theme: "light",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

 // Remove this line:
// import { useState, ChangeEvent } from "react";

const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
  const { name, value } = e.target;

  const checked =
    e.target instanceof HTMLInputElement && e.target.type === "checkbox"
      ? e.target.checked
      : undefined;

  setPreferences({
    ...preferences,
    [name]: checked !== undefined ? checked : value,
  });
};

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (preferences.newPassword !== preferences.confirmPassword) {
      alert("New password and confirm password do not match!");
      return;
    }

    alert("Preferences saved successfully!");
    // Here you can call API to save preferences
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Preferences</h1>

      <div className="max-w-3xl mx-auto bg-white p-8 rounded shadow">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Notifications */}
          <div className="flex items-center justify-between">
            <label className="text-gray-700">Enable Notifications</label>
            <input
              type="checkbox"
              name="notifications"
              checked={preferences.notifications}
              onChange={handleChange}
              className="w-5 h-5 text-orange-600 rounded focus:ring-orange-400"
            />
          </div>

          {/* Theme */}
          <div>
            <label className="block text-gray-700 mb-2">Theme</label>
            <select
              name="theme"
              value={preferences.theme}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>

          {/* Change Password */}
          <div>
            <label className="block text-gray-700 mb-2">Current Password</label>
            <input
              type="password"
              name="currentPassword"
              value={preferences.currentPassword}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
              placeholder="Enter current password"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">New Password</label>
            <input
              type="password"
              name="newPassword"
              value={preferences.newPassword}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
              placeholder="Enter new password"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Confirm New Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={preferences.confirmPassword}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
              placeholder="Confirm new password"
            />
          </div>

          {/* Save Button */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded shadow font-semibold transition"
            >
              Save Preferences
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
