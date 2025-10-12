"use client";

import { useState } from "react";
import { Plus, Users, Calendar, BookOpen, TrendingUp } from "lucide-react";

export default function CohortPlannerPage() {
  const [selectedYear, setSelectedYear] = useState("2024");

  const cohorts = [
    {
      id: 1,
      name: "2024 Form 1 Intake",
      year: "2024",
      students: 180,
      classes: 4,
      startDate: "Jan 2024",
      endDate: "Nov 2027",
      status: "Active",
    },
    {
      id: 2,
      name: "2024 Form 2 Cohort",
      year: "2023",
      students: 172,
      classes: 4,
      startDate: "Jan 2023",
      endDate: "Nov 2026",
      status: "Active",
    },
    {
      id: 3,
      name: "2024 Form 3 Cohort",
      year: "2022",
      students: 165,
      classes: 4,
      startDate: "Jan 2022",
      endDate: "Nov 2025",
      status: "Active",
    },
    {
      id: 4,
      name: "2024 Form 4 Cohort",
      year: "2021",
      students: 158,
      classes: 3,
      startDate: "Jan 2021",
      endDate: "Nov 2024",
      status: "Graduating",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Cohort Planner</h1>
          <p className="text-gray-600 mt-1">Plan and manage student cohorts across years</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Create New Cohort
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-gray-600 text-sm">Total Students</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">675</p>
          <p className="text-sm text-green-600 mt-1">+12 from last year</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-100 rounded-lg">
              <BookOpen className="w-5 h-5 text-green-600" />
            </div>
            <span className="text-gray-600 text-sm">Active Cohorts</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">4</p>
          <p className="text-sm text-gray-500 mt-1">Across all forms</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Calendar className="w-5 h-5 text-purple-600" />
            </div>
            <span className="text-gray-600 text-sm">Graduating Soon</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">158</p>
          <p className="text-sm text-gray-500 mt-1">Form 4 - Nov 2024</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-orange-100 rounded-lg">
              <TrendingUp className="w-5 h-5 text-orange-600" />
            </div>
            <span className="text-gray-600 text-sm">Avg. Retention</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">94.5%</p>
          <p className="text-sm text-green-600 mt-1">+2.1% from last year</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center gap-4 mb-6">
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="2024">Academic Year 2024</option>
            <option value="2023">Academic Year 2023</option>
            <option value="2022">Academic Year 2022</option>
          </select>
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
            View Timeline
          </button>
        </div>

        <div className="space-y-4">
          {cohorts.map((cohort) => (
            <div key={cohort.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{cohort.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Started: {cohort.startDate} • Expected Completion: {cohort.endDate}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm ${
                  cohort.status === "Active" 
                    ? "bg-green-100 text-green-700" 
                    : "bg-orange-100 text-orange-700"
                }`}>
                  {cohort.status}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Students</p>
                  <p className="text-xl font-bold text-gray-900">{cohort.students}</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Classes</p>
                  <p className="text-xl font-bold text-gray-900">{cohort.classes}</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Year Group</p>
                  <p className="text-xl font-bold text-gray-900">{cohort.year}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 text-sm">
                  View Details
                </button>
                <button className="px-4 py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 text-sm">
                  Edit Cohort
                </button>
                <button className="px-4 py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 text-sm">
                  Generate Report
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Cohort Progression Timeline</h2>
          <div className="space-y-4">
            {["Form 1", "Form 2", "Form 3", "Form 4"].map((form, index) => (
              <div key={form} className="flex items-center gap-4">
                <div className="flex-shrink-0 w-24">
                  <span className="text-sm font-medium text-gray-700">{form}</span>
                </div>
                <div className="flex-1">
                  <div className="relative h-10 bg-gray-100 rounded-lg overflow-hidden">
                    <div 
                      className={`absolute inset-y-0 left-0 ${
                        index === 0 ? "bg-blue-500" :
                        index === 1 ? "bg-green-500" :
                        index === 2 ? "bg-purple-500" : "bg-orange-500"
                      }`}
                      style={{ width: `${85 + index * 3}%` }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-sm font-medium text-white">
                        {180 - index * 7} students
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Milestones</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
              <Calendar className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <p className="font-medium text-gray-900">Form 4 Final Exams</p>
                <p className="text-sm text-gray-600">November 2024</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
              <Calendar className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <p className="font-medium text-gray-900">Form 1 2025 Intake</p>
                <p className="text-sm text-gray-600">January 2025</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
              <Calendar className="w-5 h-5 text-purple-600 mt-0.5" />
              <div>
                <p className="font-medium text-gray-900">Mid-Year Assessments</p>
                <p className="text-sm text-gray-600">June 2024</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}