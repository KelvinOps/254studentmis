// ============================================
// 9. app/(dashboard)/student-management/classes/[id]/page.tsx
// ============================================
"use client";

import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Users, BookOpen, TrendingUp } from "lucide-react";

export default function ClassDetailPage() {
  const params = useParams();
  const router = useRouter();

  const students = [
    { id: 1, name: "John Doe", admNo: "ADM001", avgScore: 85 },
    { id: 2, name: "Jane Smith", admNo: "ADM002", avgScore: 78 },
    { id: 3, name: "Mike Johnson", admNo: "ADM003", avgScore: 82 },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={() => router.back()} className="p-2 hover:bg-gray-100 rounded-lg">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Form 3A</h1>
          <p className="text-gray-600 mt-1">Science Stream • 45 Students</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-5 h-5 text-blue-600" />
            <span className="text-sm text-gray-600">Total Students</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">45</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-2">
            <BookOpen className="w-5 h-5 text-green-600" />
            <span className="text-sm text-gray-600">Subjects</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">12</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            <span className="text-sm text-gray-600">Class Average</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">81.7%</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Students</h2>
        </div>
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Adm No.</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Average Score</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {students.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{student.admNo}</td>
                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{student.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.avgScore}%</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button className="text-blue-600 hover:text-blue-700 text-sm">View Details</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}