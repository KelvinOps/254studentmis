'use client';

import { useState } from 'react';
import { Search, Filter, Plus, Upload, Download, MoreVertical } from 'lucide-react';

export default function ClassesPage() {
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data
  const classes = [
    {
      id: '1',
      code: 'DBAT(L6)/2025/S',
      branch: 'Kongoni TVC',
      programme: 'Diploma in Baking Technology L6',
      sessionType: 'Term',
      startDate: '01 Sep 2025',
      endDate: '31 Dec 2028',
      modeOfStudy: 'Full Time',
      numberOfTeachers: 0,
      status: 'Active',
    },
    {
      id: '2',
      code: 'DHD(L6)/2025/S',
      branch: 'Kongoni TVC',
      programme: 'HAIRDRESSING L6',
      sessionType: 'Term',
      startDate: '01 Sep 2025',
      endDate: '31 Jul 2028',
      modeOfStudy: 'Full Time',
      numberOfTeachers: 0,
      status: 'Active',
    },
    {
      id: '3',
      code: 'CHD(L5)/2025/S',
      branch: 'Kongoni TVC',
      programme: 'Certificate in Hairdressing L5',
      sessionType: 'Term',
      startDate: '01 Sep 2025',
      endDate: '31 Jul 2027',
      modeOfStudy: 'Full Time',
      numberOfTeachers: 0,
      status: 'Active',
    },
    {
      id: '4',
      code: 'SARD(L5)/2024/M',
      branch: 'Kongoni TVC',
      programme: 'Sustainable Agriculture for Rural Development Level 5',
      sessionType: 'Term',
      startDate: '01 May 2024',
      endDate: '31 Dec 2026',
      modeOfStudy: 'Full Time',
      numberOfTeachers: 0,
      status: 'Active',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Classes</h1>
          <nav className="text-sm text-gray-600 mt-1">
            Dashboard &gt; Student Management &gt; Class &gt; Listing
          </nav>
        </div>
      </div>

      {/* Actions Bar */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex flex-wrap gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-cyan-700 text-white rounded-lg hover:bg-cyan-800">
            <Upload size={18} />
            Browse file to upload
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700">
            <Download size={18} />
            Download
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Download size={18} />
            Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Download size={18} />
            Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 ml-auto">
            <Plus size={18} />
            Add
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Show</span>
            <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
              <option>10</option>
              <option>25</option>
              <option>50</option>
              <option>100</option>
            </select>
            <span className="text-sm text-gray-600">entries</span>
            <span className="text-sm text-gray-500">| Total 434 entries</span>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-700 focus:border-transparent"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter size={18} />
              Filters
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Code
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Branch
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Programme
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Session Type
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Start Date
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  End Date
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Mode of Study
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  No. of Teachers
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {classes.map((classItem) => (
                <tr key={classItem.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{classItem.code}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{classItem.branch}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{classItem.programme}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{classItem.sessionType}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{classItem.startDate}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{classItem.endDate}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{classItem.modeOfStudy}</td>
                  <td className="px-4 py-3 text-sm text-center text-gray-700">
                    {classItem.numberOfTeachers}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full badge-active">
                      {classItem.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button className="text-gray-600 hover:text-gray-900">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-2">
        <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">«</button>
        <button className="px-3 py-1 bg-cyan-700 text-white rounded">1</button>
        <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">2</button>
        <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">3</button>
        <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">...</button>
        <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">43</button>
        <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">44</button>
        <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">»</button>
      </div>

      {/* Footer */}
      <div className="text-center text-sm text-gray-500 pt-4 border-t">
        Powered By ABNO Softwares International Ltd
      </div>
    </div>
  );
}