"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaHome, FaUsers, FaCalendarCheck, FaHistory } from "react-icons/fa";

export default function Sidebar() {
  const pathname = usePathname();

  const linkClass = (path: string) =>
  `block px-4 py-2 rounded-lg transition duration-200 transform hover:translate-x-1 ${
    pathname === path
      ? "bg-blue-600 text-white"
      : "text-gray-700 hover:bg-gray-200"
  }`;

  return (
    <div className="w-64 h-screen bg-white shadow-lg p-5">
      <h2 className="text-2xl font-bold mb-6 text-blue-600">
        Church App
      </h2>

      <nav className="space-y-2">

  <Link href="/dashboard" className={linkClass("/dashboard")}>
    <div className="flex items-center gap-2">
      <FaHome />
      Dashboard
    </div>
  </Link>

  <Link href="/dashboard/members" className={linkClass("/dashboard/members")}>
    <div className="flex items-center gap-2">
      <FaUsers />
      Members
    </div>
  </Link>

  <Link href="/dashboard/attendance" className={linkClass("/dashboard/attendance")}>
    <div className="flex items-center gap-2">
      <FaCalendarCheck />
      Attendance
    </div>
  </Link>

  <Link href="/dashboard/history" className={linkClass("/dashboard/history")}>
    <div className="flex items-center gap-2">
      <FaHistory />
      History
    </div>
  </Link>

</nav>
    </div>
  );
}