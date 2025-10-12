// ============================================
// 11. app/(dashboard)/academics/attendance/reports/page.tsx
// ============================================
"use client";

import { Download, Filter } from "lucide-react";

export default function AttendanceReportsPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Attendance Reports</h1>
          <p className="text-gray-600 mt-1">View and analyze attendance data</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export Report
        </button>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <select className="px-4 py-2 border border-gray-300 rounded-lg">
            <option>All Classes</option>
            <option>Form 1A</option>
            <option>Form 2A</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg">
            <option>This Month</option>
            <option>Last Month</option>
            <option>This Term</option>
          </select>
          <input type="date" className="px-4 py-2 border border-gray-300 rounded-lg" />
          <input type="date" className="px-4 py-2 border border-gray-300 rounded-lg" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm text-gray-600 mb-1">Overall Attendance</p>
          <p className="text-3xl font-bold text-green-600">94.5%</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm text-gray-600 mb-1">Present Days</p>
          <p className="text-3xl font-bold text-blue-600">6,850</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm text-gray-600 mb-1">Absent Days</p>
          <p className="text-3xl font-bold text-red-600">398</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm text-gray-600 mb-1">Late Arrivals</p>
          <p className="text-3xl font-bold text-yellow-600">156</p>
        </div>
      </div>
    </div>
  );
}