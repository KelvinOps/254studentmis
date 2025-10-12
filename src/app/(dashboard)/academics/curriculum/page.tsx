// ============================================
// 19. app/(dashboard)/academics/curriculum/page.tsx
// ============================================
"use client";

import { Plus, BookOpen } from "lucide-react";

export default function CurriculumPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Curriculum Management</h1>
          <p className="text-gray-600 mt-1">Manage curriculum and course content</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Curriculum
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {["Form 1 - 8-4-4 System", "Form 2 - 8-4-4 System", "Form 3 - 8-4-4 System", "Form 4 - 8-4-4 System"].map((curr) => (
          <div key={curr} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-2">{curr}</h3>
                <p className="text-sm text-gray-600 mb-4">12 Subjects • 180 Students</p>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 text-sm">
                    View Details
                  </button>
                  <button className="px-4 py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 text-sm">
                    Edit
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}