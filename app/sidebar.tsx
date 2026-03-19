"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Squares2X2Icon as DashboardIcon,
  AcademicCapIcon,
  UserGroupIcon,
  CalendarDaysIcon,
  ChartBarSquareIcon as ChartIcon,
  ClipboardDocumentListIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/outline";

export default function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { href: "/Admin/admindashboard", label: "Dashboard", icon: DashboardIcon },
    { href: "/Admin/Student", label: "Students", icon: AcademicCapIcon },
    { href: "/Admin/Staff", label: "Staff", icon: CalendarDaysIcon },
    { href: "/Admin/studentmentor", label: "Mentors", icon: UserGroupIcon },    
    { href: "/Admin/studentmentoring", label: "Mentoring Sessions", icon: ChartIcon },
  ];

  return (
    <div className="flex flex-col h-full bg-white px-4 py-6">
      <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-3 mb-4">
        Admin Tools
      </p>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <SidebarItem
            key={item.href}
            {...item}
            isActive={pathname === item.href}
          />
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-gray-100">
        <SidebarItem
          href="/settings"
          label="Settings"
          icon={Cog6ToothIcon}
          isActive={pathname === "/settings"}
        />
      </div>
    </div>
  );
}

function SidebarItem({ href, label, icon: Icon, isActive }: any) {
  return (
    <Link
      href={href}
      className={`
        group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all
        ${isActive 
          ? "bg-blue-600 text-white shadow-lg shadow-blue-200" 
          : "text-gray-500 hover:bg-gray-50 hover:text-blue-600"
        }
      `}
    >
      <Icon className={`h-5 w-5 shrink-0 ${isActive ? "text-white" : "text-gray-400 group-hover:text-blue-600"}`} />
      <span>{label}</span>
    </Link>
  );
}