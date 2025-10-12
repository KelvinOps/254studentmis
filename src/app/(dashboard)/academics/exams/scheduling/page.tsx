// ============================================
// 14. app/(dashboard)/academics/exams/scheduling/page.tsx
// ============================================
"use client";

import { Plus, Calendar } from "lucide-react";

export default function ExamSchedulingPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Exam Scheduling</h1>
          <p className="text-gray-600 mt-1">Schedule and manage examinations</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Schedule New Exam
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-50 rounded-lg p-6">
          <Calendar className="w-8 h-8 text-blue-600 mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">Mid-Term Exams</h3>
          <p className="text-sm text-gray-600 mb-3">June 15-20, 2024</p>
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">Upcoming</span>
        </div>

        <div className="bg-green-50 rounded-lg p-6">
          <Calendar className="w-8 h-8 text-green-600 mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">End Term Exams</h3>
          <p className="text-sm text-gray-600 mb-3">November 5-15, 2024</p>
          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">Scheduled</span>
        </div>

        <div className="bg-purple-50 rounded-lg p-6">
          <Calendar className="w-8 h-8 text-purple-600 mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">Mock Exams</h3>
          <p className="text-sm text-gray-600 mb-3">September 1-10, 2024</p>
          <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">Completed</span>
        </div>
      </div>
    </div>
  );
}
