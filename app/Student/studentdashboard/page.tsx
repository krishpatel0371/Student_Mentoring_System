import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';
import {
    BookOpenIcon, CalendarIcon,
    CheckCircleIcon, ChartBarIcon,
    ChatBubbleLeftRightIcon,
    RocketLaunchIcon,
    AcademicCapIcon,
    GlobeAltIcon,
    LifebuoyIcon,
    NewspaperIcon,
    ArrowUpRightIcon,
    SparklesIcon
} from "@heroicons/react/24/outline";
import Link from 'next/link';

export default async function StudentDashboard() {
    const cookieStore = await cookies();
    const userIdCookie = cookieStore.get('user_id');
    const currentStudentId = userIdCookie ? parseInt(userIdCookie.value) : 1;

    // 1. Fetch Student & Assigned Mentor
    const student = await prisma.student.findUnique({
        where: { StudentID: currentStudentId },
        select: { StudentName: true }
    });

    const mentorData = await prisma.studentmentor.findFirst({
        where: { StudentID: currentStudentId },
        orderBy: { FromDate: 'desc' },
        select: {
            staff: {
                select: {
                    StaffName: true,
                    EmailAddress: true,
                    MobileNo: true
                }
            }
        }
    });

    const mentor = mentorData ? mentorData.staff : null;

    // 2. Fetch History
    const historyData = await prisma.studentmentoring.findMany({
        where: { studentmentor: { StudentID: currentStudentId } },
        orderBy: { DateOfMentoring: 'desc' },
        take: 3,
        select: {
            DateOfMentoring: true,
            IssuesDiscussed: true,
            AttendanceStatus: true,
            StressLevel: true
        }
    });

    // Helper for safe date formatting
    const formatDate = (date: Date | null) => {
        if (!date) return 'TBD';
        return new Date(date).toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
        });
    };

    // Motivational Quote
    const quote = "Technology is just a tool. In terms of getting the kids working together and motivating them, the teacher is the most important.";

    return (
        <div className="p-4 md:p-8 bg-slate-50 min-h-screen space-y-10 font-sans" suppressHydrationWarning>

            {/* 1. Student Success Hero */}
            <div className="relative rounded-[3rem] overflow-hidden bg-white border border-slate-200 shadow-2xl p-10 md:p-16 mb-12 group">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-cyan-500/5 to-white z-0"></div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-teal-400/10 -mr-32 -mt-32 rounded-full blur-3xl"></div>
                
                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-12">
                    <div className="max-w-xl">
                        <div className="flex items-center gap-3 mb-8">
                            <span className="bg-teal-100 text-teal-700 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border border-teal-200 shadow-sm flex items-center gap-2">
                                <SparklesIcon className="w-4 h-4" /> Personal Growth Portal
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight mb-6 leading-tight">
                            Master your <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600">Future</span>
                        </h1>
                        <p className="text-slate-600 text-lg font-medium leading-relaxed mb-8">
                            Keep pushing, <span className="text-slate-900 font-extrabold">{student?.StudentName || 'Scholar'}</span>. Your persistence today defines your success tomorrow.
                        </p>
                        <div className="bg-slate-50/50 backdrop-blur-sm border border-slate-100 p-5 rounded-3xl italic text-slate-400 text-sm font-semibold relative">
                            <span className="absolute -top-3 -left-1 text-4xl text-teal-200 opacity-50">“</span>
                            {quote}
                        </div>
                    </div>
                    
                    <div className="shrink-0">
                         <div className="w-32 h-32 md:w-40 md:h-40 rounded-[2.5rem] bg-teal-600 shadow-2xl shadow-teal-200 flex flex-col items-center justify-center text-white p-4 text-center ring-8 ring-teal-50">
                             <RocketLaunchIcon className="w-10 h-10 mb-2" />
                             <span className="text-xs font-black uppercase tracking-widest opacity-80">Rank</span>
                             <span className="text-2xl font-black italic">Elite</span>
                         </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">

                {/* Col 1 & 2: Main Content */}
                <div className="xl:col-span-2 space-y-10">
                    
                    {/* Academic Hub (External Links) */}
                    <div>
                        <h2 className="text-xl font-black text-slate-800 tracking-tight uppercase mb-6 flex items-center gap-3">
                            <BookOpenIcon className="w-6 h-6 text-teal-500" /> Academic & External Resources
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            <Link href="https://moodle.com" target="_blank" className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
                                <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center mb-4 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                                    <GlobeAltIcon className="w-6 h-6" />
                                </div>
                                <h4 className="font-bold text-slate-900 mb-1 flex items-center justify-between">
                                    Moodle Portal <ArrowUpRightIcon className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </h4>
                                <p className="text-xs text-slate-400 font-medium">LMS & Assessment Center</p>
                            </Link>

                            <Link href="https://library.university.edu" target="_blank" className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
                                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                    <AcademicCapIcon className="w-6 h-6" />
                                </div>
                                <h4 className="font-bold text-slate-900 mb-1 flex items-center justify-between">
                                    E-Library <ArrowUpRightIcon className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </h4>
                                <p className="text-xs text-slate-400 font-medium">Journals & Research Papers</p>
                            </Link>

                            <Link href="#" className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
                                <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4 group-hover:bg-rose-600 group-hover:text-white transition-colors">
                                    <LifebuoyIcon className="w-6 h-6" />
                                </div>
                                <h4 className="font-bold text-slate-900 mb-1 flex items-center justify-between">
                                    Scholarship <ArrowUpRightIcon className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </h4>
                                <p className="text-xs text-slate-400 font-medium">Financial Aid & Grants</p>
                            </Link>

                            <Link href="#" className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
                                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                                    <CheckCircleIcon className="w-6 h-6" />
                                </div>
                                <h4 className="font-bold text-slate-900 mb-1 flex items-center justify-between">
                                    Placements <ArrowUpRightIcon className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </h4>
                                <p className="text-xs text-slate-400 font-medium">Career Cell & Internships</p>
                            </Link>

                            <Link href="#" className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
                                <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                                    <ChatBubbleLeftRightIcon className="w-6 h-6" />
                                </div>
                                <h4 className="font-bold text-slate-900 mb-1 flex items-center justify-between">
                                    Counselling <ArrowUpRightIcon className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </h4>
                                <p className="text-xs text-slate-400 font-medium">Wellness & Support</p>
                            </Link>

                            <Link href="#" className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
                                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                                    <RocketLaunchIcon className="w-6 h-6" />
                                </div>
                                <h4 className="font-bold text-slate-900 mb-1 flex items-center justify-between">
                                    Innovation <ArrowUpRightIcon className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </h4>
                                <p className="text-xs text-slate-400 font-medium">Incubation & Startups</p>
                            </Link>
                        </div>
                    </div>

                    {/* Mentoring Timeline */}
                    <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm overflow-hidden">
                        <div className="flex justify-between items-center mb-10">
                            <h3 className="font-black text-slate-800 text-xl tracking-tight uppercase">Session History</h3>
                            <Link href="/Student/history" className="text-xs font-black text-teal-600 hover:underline tracking-widest uppercase">Full Journey</Link>
                        </div>
                        <div className="space-y-8">
                            {historyData.map((session, i) => (
                                <div key={i} className="flex gap-6 group">
                                    <div className="flex flex-col items-center shrink-0">
                                        <div className="w-10 h-10 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 font-black text-[10px] group-hover:bg-teal-600 group-hover:text-white transition-all ring-4 ring-white">
                                            {session.DateOfMentoring ? new Date(session.DateOfMentoring).getDate() : '?'}
                                        </div>
                                        <div className="w-0.5 h-full bg-slate-100 my-1"></div>
                                    </div>
                                    <div className="pb-8 flex-1">
                                        <p className="text-[10px] font-black text-teal-600 uppercase tracking-widest mb-1">
                                            {formatDate(session.DateOfMentoring)}
                                        </p>
                                        <div className="bg-slate-50/50 border border-slate-50 p-6 rounded-[2rem] group-hover:border-teal-100 group-hover:bg-teal-50/30 transition-all">
                                            <h4 className="font-bold text-slate-900 text-lg mb-2">{session.IssuesDiscussed}</h4>
                                            <div className="flex gap-4">
                                                <span className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                                                    <CheckCircleIcon className="w-4 h-4 text-emerald-500" /> {session.AttendanceStatus}
                                                </span>
                                                <span className={`flex items-center gap-1.5 text-xs font-bold ${session.StressLevel === 'High' ? 'text-rose-500' : 'text-slate-400'}`}>
                                                    <ChartBarIcon className="w-4 h-4" /> Stress: {session.StressLevel}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {historyData.length === 0 && (
                                <div className="text-center py-12">
                                     <ChatBubbleLeftRightIcon className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                                     <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">No mentoring records yet</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Col 3: Side Panel */}
                <div className="space-y-10">
                    
                    {/* Mentor Card */}
                    <div className="bg-slate-900 rounded-[3rem] p-8 text-white shadow-2xl relative overflow-hidden group">
                         <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 -mr-8 -mt-8 rounded-full blur-2xl group-hover:scale-150 transition-all duration-1000"></div>
                         <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-8">Personal Mentor</h3>
                         {mentor ? (
                            <div className="relative z-10">
                                <div className="flex items-center gap-5 mb-8">
                                    <div className="w-16 h-16 rounded-[1.5rem] bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center text-white text-2xl font-black ring-4 ring-white/10 group-hover:rotate-6 transition-transform">
                                        {mentor.StaffName.charAt(0)}
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-black tracking-tight">{mentor.StaffName}</h2>
                                        <p className="text-xs text-slate-400 font-medium">Faculty Member</p>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <button 
                                        suppressHydrationWarning
                                        className="w-full bg-white text-slate-900 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-teal-50 transition-colors shadow-lg"
                                    >
                                        Message Mentor
                                    </button>
                                    <button 
                                        suppressHydrationWarning
                                        className="w-full bg-slate-800 text-slate-300 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-700 transition-colors border border-slate-700"
                                    >
                                        View Profile
                                    </button>
                                </div>
                            </div>
                         ) : (
                            <p className="text-slate-500 text-sm italic py-10">Mentor assignment pending.</p>
                         )}
                    </div>

                    {/* Discover Campus Feed */}
                    <div className="bg-white border border-slate-200 rounded-[3rem] p-10 shadow-sm relative overflow-hidden">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="font-black text-slate-800 text-sm tracking-widest uppercase">Campus Updates</h3>
                            <NewspaperIcon className="w-5 h-5 text-slate-300" />
                        </div>
                        <div className="space-y-8">
                            <div className="hover:pl-2 transition-all group">
                                <span className="text-[10px] font-black text-teal-600 uppercase tracking-widest block mb-1">News</span>
                                <h4 className="text-sm font-bold text-slate-900 leading-snug group-hover:text-teal-600 transition-colors">Digital Convocation scheduled for next month.</h4>
                            </div>
                            <div className="hover:pl-2 transition-all group">
                                <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest block mb-1">Workshop</span>
                                <h4 className="text-sm font-bold text-slate-900 leading-snug group-hover:text-indigo-600 transition-colors">AI & Ethics Seminar this Friday. Join now.</h4>
                            </div>
                             <div className="hover:pl-2 transition-all group">
                                <span className="text-[10px] font-black text-rose-600 uppercase tracking-widest block mb-1">Notice</span>
                                <h4 className="text-sm font-bold text-slate-900 leading-snug group-hover:text-rose-600 transition-colors">Semester registration deadline extended.</h4>
                            </div>
                        </div>
                        <button 
                            suppressHydrationWarning
                            className="mt-10 w-full text-slate-400 text-[10px] font-black uppercase tracking-widest hover:text-slate-900 transition-colors"
                        >
                            Explore All News
                        </button>
                    </div>

                </div>

            </div>
        </div>
    );
}
