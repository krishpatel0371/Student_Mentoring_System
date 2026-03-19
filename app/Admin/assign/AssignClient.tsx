'use client';

import { useState } from 'react';
import {
    ArrowRightIcon, CheckCircleIcon
} from "@heroicons/react/24/outline";
import { assignStudents } from '@/app/action/assign';

type Props = {
    unassignedStudents: any[];
    mentors: any[];
};

export default function AssignClient({ unassignedStudents, mentors }: Props) {
    const [selectedStudents, setSelectedStudents] = useState<number[]>([]);
    const [selectedMentor, setSelectedMentor] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);

    const handleAssign = async () => {
        if (!selectedMentor || selectedStudents.length === 0) return;

        setLoading(true);
        const result = await assignStudents(selectedStudents, selectedMentor);
        setLoading(false);

        if (result.success) {
            alert(result.success);
            // Reset selection - list will likely update via revalidatePath, 
            // but we should clear local state
            setSelectedStudents([]);
            setSelectedMentor(null);
        } else {
            alert(result.error);
        }
    };

    return (
        <div className="p-8 bg-[#F8F9FB] min-h-screen space-y-8 font-sans">
            <div className="mb-8">
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">Assign Mentors</h1>
                <p className="text-slate-500 text-sm font-medium">Map students to faculty mentors</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 items-start">

                {/* 1. Student Selection */}
                <div className="flex-1 bg-white p-6 rounded-[32px] border border-slate-50 shadow-sm w-full">
                    <h3 className="font-bold text-slate-900 mb-4">Unassigned Students ({unassignedStudents.length})</h3>
                    <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                        {unassignedStudents.map(student => (
                            <div
                                key={student.StudentID}
                                onClick={() => {
                                    if (selectedStudents.includes(student.StudentID)) {
                                        setSelectedStudents(selectedStudents.filter(id => id !== student.StudentID));
                                    } else {
                                        setSelectedStudents([...selectedStudents, student.StudentID]);
                                    }
                                }}
                                className={`p-4 rounded-xl border cursor-pointer transition-all flex justify-between items-center ${selectedStudents.includes(student.StudentID)
                                        ? 'bg-indigo-50 border-indigo-200 ring-1 ring-indigo-200'
                                        : 'bg-slate-50 border-slate-100 hover:border-indigo-100'
                                    }`}
                            >
                                <div>
                                    <p className="font-bold text-sm text-slate-900">{student.StudentName}</p>
                                    <p className="text-xs text-slate-500">{student.EnrollmentNo}</p>
                                </div>
                                {selectedStudents.includes(student.StudentID) && (
                                    <CheckCircleIcon className="w-5 h-5 text-indigo-600" />
                                )}
                            </div>
                        ))}
                        {unassignedStudents.length === 0 && (
                            <p className="text-slate-400 text-sm italic py-4 text-center">All students are assigned! 🎉</p>
                        )}
                    </div>
                </div>

                {/* Action Area */}
                <div className="flex flex-col items-center justify-center p-4">
                    <ArrowRightIcon className="w-8 h-8 text-slate-300 lg:rotate-0 rotate-90" />
                </div>

                {/* 2. Mentor Selection */}
                <div className="flex-1 bg-white p-6 rounded-[32px] border border-slate-50 shadow-sm w-full">
                    <h3 className="font-bold text-slate-900 mb-4">Select Mentor</h3>
                    <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                        {mentors.map(mentor => (
                            <div
                                key={mentor.StaffID}
                                onClick={() => setSelectedMentor(mentor.StaffID)}
                                className={`p-4 rounded-xl border cursor-pointer transition-all flex justify-between items-center ${selectedMentor === mentor.StaffID
                                        ? 'bg-indigo-50 border-indigo-200 ring-1 ring-indigo-200'
                                        : 'bg-slate-50 border-slate-100 hover:border-indigo-100'
                                    }`}
                            >
                                <div>
                                    <p className="font-bold text-sm text-slate-900">{mentor.StaffName}</p>
                                    <p className="text-xs text-slate-500">Current Load: {mentor.studentCount}</p>
                                </div>
                                {selectedMentor === mentor.StaffID && (
                                    <CheckCircleIcon className="w-5 h-5 text-indigo-600" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {/* Footer Action */}
            <div className="fixed bottom-8 right-8">
                <button
                    onClick={handleAssign}
                    disabled={selectedStudents.length === 0 || !selectedMentor || loading}
                    className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-transform flex items-center gap-3"
                >
                    {loading ? 'Assigning...' : `Assign ${selectedStudents.length} Students`}
                </button>
            </div>

        </div>
    );
}
