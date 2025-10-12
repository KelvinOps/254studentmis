// ============================================
// 16. app/(dashboard)/academics/exams/transcripts/page.tsx
// ============================================
"use client";

import { Download, Printer, Eye } from "lucide-react";

export default function TranscriptsPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Academic Transcripts</h1>
          <p className="text-gray-600 mt-1">Generate and manage student transcripts</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Search student..."
            className="px-4 py-2 border border-gray-300 rounded-lg"
          />
          <select className="px-4 py-2 border border-gray-300 rounded-lg">
            <option>All Classes</option>
            <option>Form 1A</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg">
            <option>Academic Year 2024</option>
            <option>Academic Year 2023</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900">John Doe</h3>
                <p className="text-sm text-gray-600">ADM001 • Form 3A</p>
              </div>
              <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Active</span>
            </div>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Overall Grade:</span>
                <span className="font-semibold">A-</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total Points:</span>
                <span className="font-semibold">765/900</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2 text-sm">
                <Eye className="w-4 h-4" />
                View
              </button>
              <button className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
                <Printer className="w-4 h-4" />
              </button>
              <button className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}