"use client";

import { useState } from "react";
import { Calendar, Check, X, Clock, Save } from "lucide-react";

interface Student {
  id: number;
  name: string;
  admNo: string;
  status: string | null;
}

interface AttendanceState {
  [key: number]: string;
}

export default function LessonAttendancePage() {
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");

  const students: Student[] = [
    { id: 1, name: "John Doe", admNo: "ADM001", status: null },
    { id: 2, name: "Jane Smith", admNo: "ADM002", status: null },
    { id: 3, name: "Mike Johnson", admNo: "ADM003", status: null },
    { id: 4, name: "Sarah Williams", admNo: "ADM004", status: null },
    { id: 5, name: "Tom Brown", admNo: "ADM005", status: null },
  ];

  const [attendance, setAttendance] = useState<AttendanceState>(
    students.reduce((acc, s) => ({ ...acc, [s.id]: "present" }), {} as AttendanceState)
  );

  const toggleAttendance = (id: number, status: string) => {
    setAttendance({ ...attendance, [id]: status });
  };

  const summary = {
    present: Object.values(attendance).filter((s) => s === "present").length,
    absent: Object.values(attendance).filter((s) => s === "absent").length,
    late: Object.values(attendance).filter((s) => s === "late").length,
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Lesson Attendance</h1>
        <p className="text-gray-600 mt-1">Mark attendance for todays lesson</p>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Class *</label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select class</option>
              <option value="form1a">Form 1A</option>
              <option value="form2a">Form 2A</option>
              <option value="form3a">Form 3A</option>
              <option value="form4a">Form 4A</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Subject *</label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select subject</option>
              <option value="math">Mathematics</option>
              <option value="english">English</option>
              <option value="physics">Physics</option>
              <option value="chemistry">Chemistry</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Lesson Time</label>
            <input
              type="time"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-green-50 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <Check className="w-5 h-5 text-green-600" />
            <span className="text-sm text-gray-600">Present</span>
          </div>
          <p className="text-3xl font-bold text-green-600">{summary.present}</p>
        </div>

        <div className="bg-red-50 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <X className="w-5 h-5 text-red-600" />
            <span className="text-sm text-gray-600">Absent</span>
          </div>
          <p className="text-3xl font-bold text-red-600">{summary.absent}</p>
        </div>

        <div className="bg-yellow-50 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <Clock className="w-5 h-5 text-yellow-600" />
            <span className="text-sm text-gray-600">Late</span>
          </div>
          <p className="text-3xl font-bold text-yellow-600">{summary.late}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Student List</h2>
          <div className="flex gap-2">
            <button className="px-3 py-1 text-sm bg-green-50 text-green-600 rounded-lg hover:bg-green-100">
              Mark All Present
            </button>
            <button className="px-3 py-1 text-sm bg-red-50 text-red-600 rounded-lg hover:bg-red-100">
              Mark All Absent
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Adm No.</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student Name</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {student.admNo}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">{student.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span
                      className={`px-3 py-1 text-xs rounded-full ${
                        attendance[student.id] === "present"
                          ? "bg-green-100 text-green-700"
                          : attendance[student.id] === "absent"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {attendance[student.id]}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => toggleAttendance(student.id, "present")}
                        className={`p-2 rounded-lg ${
                          attendance[student.id] === "present"
                            ? "bg-green-100 text-green-600"
                            : "bg-gray-100 text-gray-600 hover:bg-green-50"
                        }`}
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => toggleAttendance(student.id, "absent")}
                        className={`p-2 rounded-lg ${
                          attendance[student.id] === "absent"
                            ? "bg-red-100 text-red-600"
                            : "bg-gray-100 text-gray-600 hover:bg-red-50"
                        }`}
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => toggleAttendance(student.id, "late")}
                        className={`p-2 rounded-lg ${
                          attendance[student.id] === "late"
                            ? "bg-yellow-100 text-yellow-600"
                            : "bg-gray-100 text-gray-600 hover:bg-yellow-50"
                        }`}
                      >
                        <Clock className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end gap-3">
          <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100">
            Cancel
          </button>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
            <Save className="w-4 h-4" />
            Save Attendance
          </button>
        </div>
      </div>
    </div>
  );
}