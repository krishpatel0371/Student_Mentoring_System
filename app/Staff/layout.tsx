'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Squares2X2Icon as DashboardIcon,
    UserGroupIcon,
    CalendarDaysIcon,
    ChartBarSquareIcon as ChartIcon,
    Cog6ToothIcon,
} from "@heroicons/react/24/outline";

function StaffSidebar() {
    const pathname = usePathname();

    const navItems = [
        { href: "/Staff/staffdashboard", label: "Dashboard", icon: DashboardIcon },
        { href: "/Staff/sessions", label: "Sessions", icon: UserGroupIcon },
        { href: "/Staff/reports", label: "Reports", icon: ChartIcon },
    ];

    return (
        <div className="flex flex-col h-full bg-white px-4 py-6">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-3 mb-4">
                Mentor Tools
            </p>

            <nav className="flex-1 space-y-1">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`
                group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all
                ${pathname === item.href
                                ? "bg-purple-600 text-white shadow-lg shadow-purple-200"
                                : "text-gray-500 hover:bg-gray-50 hover:text-purple-600"
                            }
            `}
                    >
                        <item.icon className={`h-5 w-5 shrink-0 ${pathname === item.href ? "text-white" : "text-gray-400 group-hover:text-purple-600"}`} />
                        <span>{item.label}</span>
                    </Link>
                ))}
            </nav>

            <div className="mt-auto pt-6 border-t border-gray-100">
                <Link
                    href="/settings"
                    className="group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-gray-500 hover:bg-gray-50 hover:text-purple-600 transition-all"
                >
                    <Cog6ToothIcon className="h-5 w-5 shrink-0 text-gray-400 group-hover:text-purple-600" />
                    <span>Settings</span>
                </Link>
            </div>
        </div>
    );
}

import Header from "../header";

export default function StaffLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="h-full overflow-hidden flex flex-col">
            <header className="h-16 shrink-0 z-30">
                <Header />
            </header>

            <div className="flex flex-1 overflow-hidden">
                <aside className="hidden md:flex w-64 flex-col shrink-0 border-r border-gray-200 bg-white">
                    <StaffSidebar />
                </aside>

                <main className="flex-1 flex flex-col min-w-0 overflow-y-auto bg-[#F8F9FB]">
                    <section className="flex-1 p-6 md:p-10">
                        <div className="max-w-[1400px]">
                            {children}
                        </div>
                    </section>
                </main>
            </div>
        </div>
    );
}
