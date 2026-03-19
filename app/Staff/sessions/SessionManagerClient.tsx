'use client';

import { useState } from 'react';
import {
    PlusIcon, XMarkIcon, DocumentArrowUpIcon
} from "@heroicons/react/24/outline";
import { addStudentMentoring } from '@/app/action/studentmentoring';

type Props = {
    sessions: any[];
    mentees: any[];
};

export default function SessionManagerClient({ sessions, mentees }: Props) {
    const [showForm, setShowForm] = useState(false);

    return (
        <div className="p-8 bg-[#F8F9FB] min-h-screen space-y-8 font-sans relative">

            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 tracking-tight">Mentoring Sessions</h1>
                    <p className="text-slate-500 text-sm font-medium">Record and track your mentoring sessions</p>
                </div>
                <button
                    onClick={() => setShowForm(true)}
                    className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-slate-200 transition-all"
                >
                    <PlusIcon className="w-5 h-5" />
                    New Session Log
                </button>
            </div>

            {/* Sessions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sessions.map((session, i) => (
                    <div key={i} className="bg-white p-6 rounded-[24px] border border-slate-50 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-bold text-slate-900">{session.StudentName}</h3>
                                <p className="text-xs text-slate-500 font-medium truncate w-40">{session.IssuesDiscussed}</p>
                            </div>
                            <span className="bg-slate-50 text-slate-500 px-2 py-1 rounded-lg text-[10px] font-bold">
                                {new Date(session.DateOfMentoring).toISOString().split('T')[0]}
                            </span>
                        </div>
                        <div className="flex gap-2 mb-4">
                            <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${session.AttendanceStatus === 'Present' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                                {session.AttendanceStatus}
                            </span>
                            <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${session.StressLevel === 'High' ? 'bg-rose-50 text-rose-600' : 'bg-slate-50 text-slate-500'}`}>
                                Stress: {session.StressLevel}
                            </span>
                        </div>
                        <button className="w-full py-2 rounded-xl text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition-colors">
                            View Details
                        </button>
                    </div>
                ))}
                {sessions.length === 0 && (
                    <p className="col-span-full text-center text-slate-400 italic py-10">No sessions recorded yet.</p>
                )}
            </div>

            {/* Modal Form */}
            {showForm && (
                <div className="fixed inset-0 bg-black/5 z-50 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-2xl rounded-[32px] shadow-2xl p-8 relative animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto">
                        <button
                            onClick={() => setShowForm(false)}
                            className="absolute top-6 right-6 p-2 bg-slate-50 rounded-full hover:bg-slate-100 transition-colors"
                        >
                            <XMarkIcon className="w-5 h-5 text-slate-500" />
                        </button>

                        <h2 className="text-xl font-bold text-slate-900 mb-6">Record New Session</h2>

                        <form action={addStudentMentoring} className="space-y-6">
                            <input type="hidden" name="sourcePath" value="/Staff/sessions" />
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase">Student</label>
                                    <select name="studentMentorId" required className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-indigo-100">
                                        <option value="">Select Student...</option>
                                        {mentees.map(m => (
                                            <option key={m.StudentMentorID} value={m.StudentMentorID}>{m.StudentName}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase">Date</label>
                                    <input name="dateOfMentoring" type="date" required className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-indigo-100" />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase">Attendance</label>
                                    <select name="attendanceStatus" className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-indigo-100">
                                        <option>Present</option>
                                        <option>Absent</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase">Stress Level</label>
                                    <select name="stressLevel" className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-indigo-100">
                                        <option>Low</option>
                                        <option>Medium</option>
                                        <option>High</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase">Main Topic</label>
                                <input name="issuesDiscussed" type="text" placeholder="e.g. Career Planning" required className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-indigo-100" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase">Learner Type</label>
                                <select name="learnerType" className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-indigo-100">
                                    <option>Fast</option>
                                    <option>Average</option>
                                    <option>Slow</option>
                                </select>
                            </div>

                            <div className="flex items-center gap-2">
                                <input type="checkbox" name="isParentPresent" value="true" className="rounded text-indigo-600 focus:ring-indigo-500" />
                                <span className="text-xs font-bold text-slate-500">Parent was present</span>
                            </div>

                            <div className="flex justify-end gap-3 pt-4">
                                <button type="button" onClick={() => setShowForm(false)} className="px-6 py-3 rounded-xl font-bold text-sm text-slate-500 hover:bg-slate-50 transition-colors">Cancel</button>
                                <button type="submit" className="px-8 py-3 rounded-xl font-bold text-sm bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-200 transition-colors">Save Session Log</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </div>
    );
}
