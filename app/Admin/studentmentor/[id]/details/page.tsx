import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default async function StudentMentorDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        
        const rawAssignment = await prisma.studentmentor.findUnique({
            where: { StudentMentorID: parseInt(id, 10) },
            include: { student: true, staff: true }
        });
        
        if (!rawAssignment) {
            redirect('/Admin/studentmentor');
        }

        const assignment = {
            ...rawAssignment,
            StudentName: rawAssignment.student.StudentName,
            EnrollmentNo: rawAssignment.student.EnrollmentNo,
            MentorName: rawAssignment.staff.StaffName,
            MentorEmail: rawAssignment.staff.EmailAddress
        };

        return (
            <div className="max-w-3xl mx-auto p-6 space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-slate-900">Mentorship Assignment Details</h1>
                    <Link 
                        href="/Admin/studentmentor"
                        className="bg-slate-100 text-slate-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-200 transition-colors"
                    >
                        Back to List
                    </Link>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                    <div className="p-6 space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                                    Assignment ID
                                </label>
                                <p className="text-sm font-medium text-slate-900">#{assignment.StudentMentorID}</p>
                            </div>
                            
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                                    Status
                                </label>
                                {assignment.ToDate ? (
                                    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                                        Completed
                                    </span>
                                ) : (
                                    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700">
                                        Active
                                    </span>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                                    Student
                                </label>
                                <p className="text-sm font-medium text-slate-900">{assignment.StudentName}</p>
                                <p className="text-xs text-slate-500">Enrollment: {assignment.EnrollmentNo}</p>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                                    Mentor
                                </label>
                                <p className="text-sm font-medium text-slate-900">{assignment.MentorName}</p>
                                <p className="text-xs text-slate-500">{assignment.MentorEmail}</p>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                                    From Date
                                </label>
                                <p className="text-sm font-medium text-slate-900">
                                    {assignment.FromDate 
                                        ? new Date(assignment.FromDate).toLocaleDateString('en-US', { 
                                            month: 'long', 
                                            day: 'numeric', 
                                            year: 'numeric' 
                                        })
                                        : 'N/A'}
                                </p>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                                    To Date
                                </label>
                                <p className="text-sm font-medium text-slate-900">
                                    {assignment.ToDate 
                                        ? new Date(assignment.ToDate).toLocaleDateString('en-US', { 
                                            month: 'long', 
                                            day: 'numeric', 
                                            year: 'numeric' 
                                        })
                                        : 'Ongoing'}
                                </p>
                            </div>
                        </div>

                        {assignment.Description && (
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                                    Description
                                </label>
                                <p className="text-sm text-slate-900 bg-slate-50 px-3 py-2 rounded border border-slate-200">
                                    {assignment.Description}
                                </p>
                            </div>
                        )}
                    </div>

                    <div className="border-t border-slate-100 p-6 bg-slate-50">
                        <div className="flex gap-3">
                            <Link 
                                href={`/Admin/studentmentor/${assignment.StudentMentorID}`}
                                className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors"
                            >
                                Edit Assignment
                            </Link>
                            <Link 
                                href="/Admin/studentmentor"
                                className="bg-slate-200 text-slate-600 px-6 py-2 rounded-lg text-sm font-semibold hover:bg-slate-300 transition-colors"
                            >
                                Cancel
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        );
    } catch (error) {
        return (
            <div className="p-8 text-red-800">
                <p>Error loading assignment details</p>
                <Link 
                    href="/Admin/studentmentor"
                    className="text-indigo-600 hover:underline mt-4 inline-block"
                >
                    Back to Assignment List
                </Link>
            </div>
        );
    }
}
