import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';
import {
    UsersIcon, CalendarIcon,
    ClockIcon, AcademicCapIcon,
    ChatBubbleBottomCenterTextIcon,
    ArrowRightIcon,
    CheckBadgeIcon,
    BellAlertIcon
} from "@heroicons/react/24/outline";
import Link from 'next/link';

export default async function StaffDashboard() {
    const cookieStore = await cookies();
    const userIdCookie = cookieStore.get('user_id');
    const currentStaffId = userIdCookie ? parseInt(userIdCookie.value) : 1;

    // 1. Fetch Staff Name for Greeting
    const staff = await prisma.staff.findUnique({
        where: { StaffID: currentStaffId },
        select: { StaffName: true }
    });

    // 2. Stats Queries
    const totalMentees = await prisma.studentmentor.count({
        where: { StaffID: currentStaffId }
    });

    const upcomingCount = await prisma.studentmentoring.count({
        where: {
            studentmentor: { StaffID: currentStaffId },
            DateOfMentoring: { gte: new Date() }
        }
    });

    // 3. Mentees List (Recent 5)
    const menteesData = await prisma.studentmentor.findMany({
        where: { StaffID: currentStaffId },
        take: 5,
        orderBy: { Created: 'desc' },
        select: {
            student: {
                select: {
                    StudentID: true,
                    StudentName: true,
                    EnrollmentNo: true
                }
            },
            _count: {
                select: { studentmentoring: true }
            }
        }
    });

    const menteesList = menteesData.map(item => ({
        StudentID: item.student.StudentID,
        StudentName: item.student.StudentName,
        EnrollmentNo: item.student.EnrollmentNo,
        sessionCount: item._count.studentmentoring
    }));

    // 4. Upcoming Schedule
    const scheduleData = await prisma.studentmentoring.findMany({
        where: {
            studentmentor: { StaffID: currentStaffId },
            DateOfMentoring: { gte: new Date() }
        },
        orderBy: { DateOfMentoring: 'asc' },
        take: 4,
        select: {
            StudentMentoringID: true,
            DateOfMentoring: true,
            IssuesDiscussed: true,
            studentmentor: {
                select: {
                    student: {
                        select: { StudentName: true }
                    }
                }
            }
        }
    });

    return (
        <div className="p-4 md:p-8 bg-slate-50 min-h-screen space-y-10 font-sans">

            {/* Premium Hero Header */}
            <div className="relative rounded-[2.5rem] overflow-hidden bg-white border border-slate-200 shadow-2xl p-10 md:p-14 mb-12 group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-indigo-500/5 to-blue-500/5 opacity-40 z-0"></div>
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="bg-purple-100 text-purple-700 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-purple-200 shadow-sm">
                                Mentor Dashboard
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4 leading-tight">
                            Elevate your <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">Guidance</span>
                        </h1>
                        <p className="text-slate-500 text-lg font-medium leading-relaxed max-w-lg">
                            Hello, <span className="text-slate-900 font-black">{staff?.StaffName || 'Mentor'}</span>. Review your mentorship impact and coordinate upcoming student sessions with precision.
                        </p>
                    </div>
                    <div className="shrink-0 flex gap-4">
                        <div className="w-24 h-24 rounded-3xl bg-indigo-600 shadow-xl shadow-indigo-200 flex flex-col items-center justify-center text-white p-2">
                             <span className="text-xs font-black uppercase opacity-70">Staff ID</span>
                             <span className="text-3xl font-black tracking-tighter">#{currentStaffId}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* High Impact Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Stat Card 1 */}
                <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between group overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 -mr-16 -mt-16 rounded-full opacity-40 group-hover:scale-125 transition-transform duration-500"></div>
                    <div className="relative z-10 flex justify-between items-start mb-8">
                        <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-100 transition-transform group-hover:rotate-12">
                            <UsersIcon className="w-7 h-7" />
                        </div>
                        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Growth</span>
                    </div>
                    <div className="relative z-10">
                        <h3 className="text-4xl font-black text-slate-900 tracking-tight">{totalMentees}</h3>
                        <p className="text-sm font-bold text-slate-400 mt-1 uppercase tracking-wider">Active Mentees</p>
                    </div>
                </div>

                {/* Stat Card 2 */}
                <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between group overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 -mr-16 -mt-16 rounded-full opacity-40 group-hover:scale-125 transition-transform duration-500"></div>
                    <div className="relative z-10 flex justify-between items-start mb-8">
                        <div className="w-14 h-14 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-lg shadow-purple-100 transition-transform group-hover:rotate-12">
                            <CalendarIcon className="w-7 h-7" />
                        </div>
                        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Upcoming</span>
                    </div>
                    <div className="relative z-10">
                        <h3 className="text-4xl font-black text-slate-900 tracking-tight">{upcomingCount}</h3>
                        <p className="text-sm font-bold text-slate-400 mt-1 uppercase tracking-wider">Scheduled Meetings</p>
                    </div>
                </div>

                {/* Stat Card 3 */}
                <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between group overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 -mr-16 -mt-16 rounded-full opacity-40 group-hover:scale-125 transition-transform duration-500"></div>
                    <div className="relative z-10 flex justify-between items-start mb-8">
                        <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-100 transition-transform group-hover:rotate-12">
                            <ClockIcon className="w-7 h-7" />
                        </div>
                        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Engagement</span>
                    </div>
                    <div className="relative z-10">
                        <h3 className="text-4xl font-black text-slate-900 tracking-tight">
                            {totalMentees > 0 ? (menteesList.reduce((acc, curr) => acc + curr.sessionCount, 0) / totalMentees).toFixed(1) : '0.0'}
                        </h3>
                        <p className="text-sm font-bold text-slate-400 mt-1 uppercase tracking-wider">Avg Sessions / Student</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-10 mt-6">
                
                {/* Mentee Portfolio */}
                <div className="xl:col-span-2 space-y-6">
                    <div className="flex justify-between items-end">
                        <div>
                            <h2 className="text-xl font-black text-slate-800 tracking-tight uppercase">My Mentees</h2>
                            <p className="text-sm font-semibold text-slate-400">Your assigned student body</p>
                        </div>
                        <Link href="/Staff/sessions" className="text-xs font-black text-indigo-600 hover:text-indigo-800 flex items-center gap-2 group tracking-widest uppercase">
                            Full List <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {menteesList.map((student) => (
                            <div key={student.StudentID} className="bg-white border border-slate-200 rounded-[2rem] p-6 hover:shadow-xl transition-all group flex flex-col">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 font-black uppercase text-sm group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                        {student.StudentName.substring(0, 2)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-sm font-black text-slate-900 truncate">{student.StudentName}</h4>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{student.EnrollmentNo}</p>
                                    </div>
                                    <Link href="/Staff/sessions" className="p-2 bg-slate-50 rounded-xl text-slate-300 hover:text-indigo-600 transition-colors">
                                        <ChatBubbleBottomCenterTextIcon className="w-5 h-5" />
                                    </Link>
                                </div>
                                <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
                                     <div className="flex items-center gap-2">
                                        <CheckBadgeIcon className="w-4 h-4 text-emerald-500" />
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">Active Relationship</span>
                                     </div>
                                     <span className="bg-indigo-50 text-indigo-700 text-[10px] font-black px-3 py-1 rounded-full border border-indigo-100">
                                        {student.sessionCount} Logs
                                     </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {menteesList.length === 0 && (
                        <div className="py-20 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
                            <UsersIcon className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                            <p className="text-slate-500 font-bold">No mentees assigned yet.</p>
                            <p className="text-slate-400 text-sm mt-1">Contact admin to view your mentee associations.</p>
                        </div>
                    )}
                </div>

                {/* Side Content: Schedule & Alerts */}
                <div className="space-y-10">
                    <div>
                        <h2 className="text-lg font-black text-slate-800 tracking-tight uppercase mb-6 flex items-center gap-3">
                            <ClockIcon className="w-6 h-6 text-indigo-500" /> Timeline
                        </h2>
                        <div className="space-y-4">
                            {scheduleData.length > 0 ? (
                                scheduleData.map((meeting) => (
                                    <div key={meeting.StudentMentoringID} className="flex gap-4 group">
                                        <div className="flex flex-col items-center shrink-0">
                                            <div className="w-3 h-3 rounded-full bg-indigo-500 group-hover:scale-125 transition-transform"></div>
                                            <div className="w-0.5 h-full bg-slate-200 rounded-full my-1"></div>
                                        </div>
                                        <div className="pb-8">
                                            <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-1">
                                                {new Date(meeting.DateOfMentoring!).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                            </p>
                                            <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                                                <h4 className="font-bold text-slate-900 text-sm mb-1">{meeting.studentmentor.student.StudentName}</h4>
                                                <p className="text-xs text-slate-400 font-medium italic truncate max-w-[150px]">
                                                    "{meeting.IssuesDiscussed || 'Reviewing progress'}"
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest bg-white border border-slate-100 p-6 rounded-3xl text-center">No upcoming sessions</p>
                            )}
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-rose-500/90 to-red-600 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-rose-200 relative overflow-hidden group">
                        <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                        <div className="flex items-start gap-4 relative z-10">
                            <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
                                <BellAlertIcon className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="font-black text-xl leading-tight mb-1 uppercase tracking-tight">Focus<br />Required</h3>
                                <p className="text-rose-100 text-xs font-semibold opacity-90">Attention needed on attendance deviations.</p>
                            </div>
                        </div>
                        <button className="mt-8 w-full bg-white text-rose-600 text-xs font-black py-4 rounded-2xl shadow-xl hover:bg-rose-50 transition-colors uppercase tracking-widest">
                            Run Analysis
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}
