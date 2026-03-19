'use client';
import Header from "../header";
import Sidebar from "../sidebar";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="h-full overflow-hidden flex flex-col">
            {/* 1. STICKY HEADER */}
            <header className="h-16 shrink-0 z-30">
                <Header />
            </header>

            {/* 2. MAIN VIEWPORT */}
            <div className="flex flex-1 overflow-hidden">

                <aside className="hidden md:flex w-64 flex-col shrink-0 border-r border-gray-200 bg-white">
                    <Sidebar />
                </aside>

                {/* 4. SCROLLABLE CONTENT */}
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
