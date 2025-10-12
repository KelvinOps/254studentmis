// ============================================
// 15. app/(dashboard)/academics/exams/results/page.tsx
// ============================================
"use client";

import { Download, Eye } from "lucide-react";

export default function ExamResultsPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Exam Results</h1>
          <p className="text-gray-600 mt-1">View and manage examination results</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export Results
        </button>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <select className="px-4 py-2 border border-gray-300 rounded-lg">
            <option>Select Exam</option>
            <option>Mid-Term 2024</option>
            <option>End Term 2024</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg">
            <option>All Classes</option>
            <option>Form 1A</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg">
            <option>All Subjects</option>
            <option>Mathematics</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Total Marks</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Mean Grade</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Rank</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            <tr className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">John Doe</td>
              <td className="px-6 py-4 text-center">765/900</td>
              <td className="px-6 py-4 text-center"><span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">A-</span></td>
              <td className="px-6 py-4 text-center font-semibold">1</td>
              <td className="px-6 py-4 text-center">
                <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                  <Eye className="w-4 h-4" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}