'use client';

import { useState } from 'react';
import {
    UserPlusIcon, PencilSquareIcon, TrashIcon,
    MagnifyingGlassIcon, FunnelIcon
} from "@heroicons/react/24/outline";

export default function UserManagement() {
    const [activeTab, setActiveTab] = useState<'Mentors' | 'Students'>('Mentors');

    const mentors = [
        { id: 1, name: "Dr. Sarah Wilson", dept: "CS", students: 12 },
        { id: 2, name: "Prof. James Carter", dept: "IT", students: 8 },
    ];

    const students = [
        { id: 101, name: "Alice Smith", dept: "CS", year: "3rd", mentor: "Dr. Sarah Wilson" },
        { id: 102, name: "Bob Jones", dept: "CS", year: "2nd", mentor: "Unassigned" },
    ];

    return (
        <div className="p-8 bg-[#F8F9FB] min-h-screen space-y-8 font-sans">

            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 tracking-tight">User Management</h1>
                    <p className="text-slate-500 text-sm font-medium">Manage faculty and student profiles</p>
                </div>
                <button className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-slate-200 transition-all">
                    <UserPlusIcon className="w-5 h-5" />
                    Add New {activeTab === 'Mentors' ? 'Mentor' : 'Student'}
                </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 p-1 bg-white rounded-xl w-fit border border-slate-100">
                {(['Mentors', 'Students'] as const).map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-8 py-2.5 rounded-lg text-sm font-bold transition-all ${activeTab === tab
                                ? 'bg-slate-900 text-white shadow-md'
                                : 'text-slate-500 hover:bg-slate-50'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="bg-white p-6 rounded-[32px] border border-slate-50 shadow-sm">

                {/* Toolbar */}
                <div className="flex gap-4 mb-6">
                    <div className="relative flex-1">
                        <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search users..."
                            className="w-full bg-slate-50 border-none rounded-xl py-3 pl-12 pr-4 text-sm font-medium focus:ring-2 focus:ring-indigo-100"
                        />
                    </div>
                    <button className="px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50">
                        <FunnelIcon className="w-5 h-5" />
                    </button>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-slate-400 text-xs uppercase tracking-wider border-b border-slate-100">
                                <th className="pb-4 pl-4">Name</th>
                                <th className="pb-4">Department</th>
                                {activeTab === 'Mentors' ? (
                                    <th className="pb-4">Assigned Students</th>
                                ) : (
                                    <>
                                        <th className="pb-4">Year</th>
                                        <th className="pb-4">Mentor</th>
                                    </>
                                )}
                                <th className="pb-4 text-right pr-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm font-medium text-slate-700">
                            {(activeTab === 'Mentors' ? mentors : students).map((user: any) => (
                                <tr key={user.id} className="group hover:bg-slate-50 transition-colors">
                                    <td className="py-4 pl-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">
                                                {user.name.charAt(0)}
                                            </div>
                                            <span className="font-bold text-slate-900">{user.name}</span>
                                        </div>
                                    </td>
                                    <td className="py-4">{user.dept}</td>

                                    {activeTab === 'Mentors' ? (
                                        <td className="py-4">
                                            <span className="bg-indigo-50 text-indigo-600 px-2 py-1 rounded-lg text-xs font-bold">
                                                {user.students} Students
                                            </span>
                                        </td>
                                    ) : (
                                        <>
                                            <td className="py-4">{user.year}</td>
                                            <td className="py-4">
                                                <span className={`px-2 py-1 rounded-lg text-xs font-bold ${user.mentor === 'Unassigned'
                                                        ? 'bg-orange-50 text-orange-600'
                                                        : 'bg-emerald-50 text-emerald-600'
                                                    }`}>
                                                    {user.mentor}
                                                </span>
                                            </td>
                                        </>
                                    )}

                                    <td className="py-4 text-right pr-4">
                                        <div className="flex justify-end gap-2">
                                            <button className="p-2 hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 rounded-lg transition-colors">
                                                <PencilSquareIcon className="w-4 h-4" />
                                            </button>
                                            <button className="p-2 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg transition-colors">
                                                <TrashIcon className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    );
}
