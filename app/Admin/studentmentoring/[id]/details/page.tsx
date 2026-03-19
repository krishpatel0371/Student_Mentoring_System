import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default async function StudentMentoringDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        
        const rawSession = await prisma.studentmentoring.findUnique({
            where: { StudentMentoringID: parseInt(id, 10) },
            include: {
                studentmentor: {
                    include: { student: true, staff: true }
                }
            }
        });
        
        if (!rawSession) {
            redirect('/Admin/studentmentoring');
        }

        const session = {
            ...rawSession,
            StudentName: rawSession.studentmentor.student.StudentName,
            EnrollmentNo: rawSession.studentmentor.student.EnrollmentNo,
            MentorName: rawSession.studentmentor.staff.StaffName,
            MentorEmail: rawSession.studentmentor.staff.EmailAddress
        };

        return (
            <div className="max-w-3xl mx-auto p-6 space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-slate-900">Mentoring Session Details</h1>
                    <Link 
                        href="/Admin/studentmentoring"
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
                                    Session ID
                                </label>
                                <p className="text-sm font-medium text-slate-900">#{session.StudentMentoringID}</p>
                            </div>
                            
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                                    Date of Mentoring
                                </label>
                                <p className="text-sm font-medium text-slate-900">
                                    {session.DateOfMentoring ? new Date(session.DateOfMentoring).toLocaleDateString('en-US', { 
                                        month: 'long', 
                                        day: 'numeric', 
                                        year: 'numeric' 
                                    }) : 'N/A'}
                                </p>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                                    Student
                                </label>
                                <p className="text-sm font-medium text-slate-900">{session.StudentName}</p>
                                <p className="text-xs text-slate-500">Enrollment: {session.EnrollmentNo}</p>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                                    Mentor
                                </label>
                                <p className="text-sm font-medium text-slate-900">{session.MentorName}</p>
                                <p className="text-xs text-slate-500">{session.MentorEmail}</p>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                                    Attendance Status
                                </label>
                                <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                    session.AttendanceStatus === 'Present' 
                                        ? 'bg-green-50 text-green-700'
                                        : session.AttendanceStatus === 'Late'
                                        ? 'bg-amber-50 text-amber-700'
                                        : 'bg-red-50 text-red-700'
                                }`}>
                                    {session.AttendanceStatus}
                                </span>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                                    Stress Level
                                </label>
                                <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                    session.StressLevel === 'High' 
                                        ? 'bg-rose-50 text-rose-700'
                                        : session.StressLevel === 'Medium'
                                        ? 'bg-amber-50 text-amber-700'
                                        : 'bg-emerald-50 text-emerald-700'
                                }`}>
                                    {session.StressLevel}
                                </span>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                                    Learner Type
                                </label>
                                <p className="text-sm font-medium text-slate-900">{session.LearnerType || 'N/A'}</p>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                                    Parent Present
                                </label>
                                <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                    session.IsParentPresent
                                        ? 'bg-blue-50 text-blue-700'
                                        : 'bg-slate-50 text-slate-600'
                                }`}>
                                    {session.IsParentPresent ? 'Yes' : 'No'}
                                </span>
                            </div>
                        </div>

                        {session.IssuesDiscussed && (
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                                    Issues Discussed
                                </label>
                                <p className="text-sm text-slate-900 bg-slate-50 px-3 py-2 rounded border border-slate-200">
                                    {session.IssuesDiscussed}
                                </p>
                            </div>
                        )}
                    </div>

                    <div className="border-t border-slate-100 p-6 bg-slate-50">
                        <div className="flex gap-3">
                            <Link 
                                href={`/Admin/studentmentoring/${session.StudentMentoringID}`}
                                className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors"
                            >
                                Edit Session
                            </Link>
                            <Link 
                                href="/Admin/studentmentoring"
                                className="bg-slate-200 text-slate-600 px-6 py-2 rounded-lg text-sm font-semibold hover:bg-slate-300 transition-colors"
                            >
                                Cancel
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        );
    } catch (error: any) {
        if (error.digest?.startsWith('NEXT_REDIRECT')) throw error;
        return (
            <div className="p-8 text-red-800">
                <p>Error loading session details</p>
                <Link 
                    href="/Admin/studentmentoring"
                    className="text-indigo-600 hover:underline mt-4 inline-block"
                >
                    Back to Session List
                </Link>
            </div>
        );
    }
}
