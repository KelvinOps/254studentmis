//app/(dashboard)/layout.tsx
//

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  DollarSign,
  Building2,
  ChevronRight,
  Menu,
  X,
  LogOut,
  Settings,
  Bell,
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  {
    name: 'Student Management',
    icon: Users,
    children: [
      { name: 'Student Search', href: '/student-management/student-search' },
      { name: 'Students', href: '/student-management/students' },
      { name: 'ID Cards', href: '/student-management/id-cards' },
      { name: 'Applicants', href: '/student-management/applicants' },
      { name: 'Student Reporting', href: '/student-management/student-reporting' },
      { name: 'Cohort Session Planner', href: '/student-management/cohort-planner' },
      { name: 'Classes', href: '/student-management/classes' },
    ],
  },
  {
    name: 'Student Academics',
    icon: GraduationCap,
    children: [
      { name: 'Lesson Attendance', href: '/academics/attendance/lesson' },
      { name: 'Attendance Reports', href: '/academics/attendance/reports' },
      { name: 'Marks Entry', href: '/academics/marks/entry' },
      { name: 'CAT Entry', href: '/academics/marks/cat' },
      { name: 'Exam Scheduling', href: '/academics/exams/scheduling' },
      { name: 'Exam Results', href: '/academics/exams/results' },
      { name: 'Transcripts', href: '/academics/exams/transcripts' },
      { name: 'Subject Registrations', href: '/academics/subjects/registration' },
      { name: 'Subjects', href: '/academics/subjects' },
      { name: 'Curriculums', href: '/academics/curriculum' },
      { name: 'Tutor Profile', href: '/academics/tutors' },
      { name: 'Timetable', href: '/academics/timetable/time-table' },
    ],
  },
  {
    name: 'Finance',
    icon: DollarSign,
    children: [
      { name: 'Fee Structure', href: '/finance/fee-structure' },
      { name: 'Payments', href: '/finance/payments' },
      { name: 'Invoices', href: '/finance/invoices' },
      { name: 'Reports', href: '/finance/reports' },
    ],
  },
  {
    name: 'Hostel',
    icon: Building2,
    children: [
      { name: 'Buildings', href: '/hostel/buildings' },
      { name: 'Rooms', href: '/hostel/rooms' },
      { name: 'Bookings', href: '/hostel/bookings' },
    ],
  },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

  useEffect(() => {
    // Auto-expand menus based on current path
    navigation.forEach((item) => {
      if (item.children) {
        const isActive = item.children.some((child) => pathname?.startsWith(child.href));
        if (isActive && !expandedMenus.includes(item.name)) {
          setExpandedMenus([...expandedMenus, item.name]);
        }
      }
    });
  }, [pathname]);

  const toggleMenu = (name: string) => {
    setExpandedMenus((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Header */}
      <header className="bg-cyan-700 text-white shadow-lg sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-cyan-800"
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-cyan-700 text-xl font-bold">I</span>
              </div>
              <div>
                <h1 className="text-lg font-bold">Intellimis</h1>
                <p className="text-xs text-cyan-100">Kongoni Technical and Vocational College</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 rounded-lg hover:bg-cyan-800 relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="p-2 rounded-lg hover:bg-cyan-800">
              <Settings size={20} />
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-cyan-800"
            >
              <LogOut size={18} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-30 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } mt-[64px] lg:mt-0`}
        >
          <nav className="h-full overflow-y-auto py-4 px-3">
            <div className="space-y-1">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.children ? (
                    <>
                      <button
                        onClick={() => toggleMenu(item.name)}
                        className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100"
                      >
                        <div className="flex items-center gap-3">
                          <item.icon size={20} />
                          <span>{item.name}</span>
                        </div>
                        <ChevronRight
                          size={16}
                          className={`transform transition-transform ${
                            expandedMenus.includes(item.name) ? 'rotate-90' : ''
                          }`}
                        />
                      </button>
                      {expandedMenus.includes(item.name) && (
                        <div className="ml-6 mt-1 space-y-1">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className={`block px-3 py-2 text-sm rounded-lg ${
                                pathname === child.href
                                  ? 'bg-cyan-700 text-white'
                                  : 'text-gray-600 hover:bg-gray-100'
                              }`}
                              onClick={() => setSidebarOpen(false)}
                            >
                              {child.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={`flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg ${
                        pathname === item.href
                          ? 'bg-cyan-700 text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                      onClick={() => setSidebarOpen(false)}
                    >
                      <item.icon size={20} />
                      <span>{item.name}</span>
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </nav>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}