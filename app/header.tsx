'use client';

import React from "react";
import {
  BellIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { logout, getSessionUser } from "./action/auth";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const [user, setUser] = React.useState<{ name: string, role: string } | null>(null);

  React.useEffect(() => {
    getSessionUser().then(res => {
      if (res) setUser(res);
    });
  }, []);

  let homeLink = "/";
  if (pathname?.startsWith("/Admin")) {
    homeLink = "/Admin/admindashboard";
  } else if (pathname?.startsWith("/Staff")) {
    homeLink = "/Staff/staffdashboard";
  } else if (pathname?.startsWith("/Student")) {
    homeLink = "/Student/studentdashboard";
  }

  return (
    <nav className="h-full w-full bg-white border-b border-gray-100 px-6 flex items-center justify-between">

      {/* Left Section: Logo matching Sidebar height */}
      <Link href={homeLink} className="flex items-center gap-3 hover:opacity-80 transition-opacity group">
        <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold group-hover:bg-blue-700 transition-colors">
          S
        </div>
        <span className="text-base font-bold tracking-tight text-slate-800">
          Student Mentoring System
        </span>
      </Link>

      {/* Center: Clean Search bar */}
      <div className="hidden md:flex flex-1 justify-center max-w-md ml-10">
        <div className="relative w-full">
          <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <MagnifyingGlassIcon className="h-4 w-4 text-gray-400" />
          </span>
          <input
            type="text"
            placeholder="Search dashboard..."
            className="w-full bg-gray-50 border-none rounded-xl py-2 pl-10 text-sm focus:ring-2 focus:ring-blue-500 transition-all"
          />
        </div>
      </div>

      {/* Right Section: Profile & Notifications */}
      <div className="flex items-center gap-4">
        <button className="p-2 text-gray-400 hover:bg-gray-50 rounded-full relative">
          <BellIcon className="h-5 w-5" />
          <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border-2 border-white" />
        </button>

        <div className="h-8 w-px bg-gray-100 mx-2" />

        <button className="flex items-center gap-3 group">
          <img
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&q=80"
            alt="User"
            className="h-9 w-9 rounded-full object-cover border border-gray-100"
          />
          <div className="hidden sm:block text-left">
            <p className="text-sm font-semibold text-slate-800">{user ? user.name : "Loading..."}</p>
            <p className="text-[11px] text-gray-400">{user ? user.role : ""}</p>
          </div>
          <ChevronDownIcon className="h-4 w-4 text-gray-400" />
        </button>

        <form action={logout}>
          <button type="submit" className="text-sm text-red-600 hover:text-red-700 font-medium ml-2">
            Logout
          </button>
        </form>
      </div>
    </nav>
  );
}