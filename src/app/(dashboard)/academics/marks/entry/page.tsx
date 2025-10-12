"use client";

import { useState } from "react";
import { Save, Download } from "lucide-react";

interface Student {
  id: number;
  name: string;
  admNo: string;
  mark: string;
}

interface MarksState {
  [key: number]: string;
}

export default function MarksEntryPage() {
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedExam, setSelectedExam] = useState("");

  const students: Student[] = [
    { id: 1, name: "John Doe", admNo: "ADM001", mark: "" },
    { id: 2, name: "Jane Smith", admNo: "ADM002", mark: "" },
    { id: 3, name: "Mike Johnson", admNo: "ADM003", mark: "" },
    { id: 4, name: "Sarah Williams", admNo: "ADM004", mark: "" },
    { id: 5, name: "Tom Brown", admNo: "ADM005", mark: "" },
  ];

  const [marks, setMarks] = useState<MarksState>(
    students.reduce((acc, s) => ({ ...acc, [s.id]: "" }), {} as MarksState)
  );

  const handleMarkChange = (id: number, value: string) => {
    setMarks({ ...marks, [id]: value });
  };

  const getGrade = (mark: number) => {
    if (mark >= 80) return "A";
    if (mark >= 75) return "A-";
    if (mark >= 70) return "B+";
    if (mark >= 65) return "B";
    if (mark >= 60) return "B-";
    if (mark >= 55) return "C+";
    if (mark >= 50) return "C";
    if (mark >= 45) return "C-";
    if (mark >= 40) return "D+";
    if (mark >= 35) return "D";
    if (mark >= 30) return "D-";
    return "E";
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Marks Entry</h1>
          <p className="text-gray-600 mt-1">Enter student examination marks</p>
        </div>
        <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
          <Download className="w-4 h-4" />
          Download Template
        </button>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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
              <option value="biology">Biology</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Exam Type *</label>
            <select
              value={selectedExam}
              onChange={(e) => setSelectedExam(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select exam</option>
              <option value="cat1">CAT 1</option>
              <option value="cat2">CAT 2</option>
              <option value="midterm">Mid Term</option>
              <option value="final">End Term</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Out Of</label>
            <input
              type="number"
              defaultValue="100"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Enter Marks</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Adm No.</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student Name</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Marks (Out of 100)</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Grade</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {students.map((student) => {
                const mark = parseInt(marks[student.id] || "0") || 0;
                const grade = marks[student.id] ? getGrade(mark) : "-";
                return (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {student.admNo}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{student.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={marks[student.id] || ""}
                        onChange={(e) => handleMarkChange(student.id, e.target.value)}
                        className="w-24 px-3 py-2 border border-gray-300 rounded-lg text-center focus:ring-2 focus:ring-blue-500"
                        placeholder="0"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                        mark >= 70 ? "bg-green-100 text-green-700" :
                        mark >= 50 ? "bg-blue-100 text-blue-700" :
                        mark >= 40 ? "bg-yellow-100 text-yellow-700" :
                        mark > 0 ? "bg-red-100 text-red-700" : "bg-gray-100 text-gray-700"
                      }`}>
                        {grade}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="Optional remarks"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm text-gray-600">
              <span className="font-medium">Statistics: </span>
              Highest: 85 | Lowest: 45 | Average: 67.5 | Mean Grade: B
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100">
              Cancel
            </button>
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
              <Save className="w-4 h-4" />
              Save Marks
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}