import { prisma } from '@/lib/prisma';
import { deleteStudentMentor } from '@/app/action/studentmentor';
import Link from 'next/link';
import { 
  UserIcon, 
  UserGroupIcon, 
  ArrowsRightLeftIcon,
  CalendarDaysIcon,
  ChatBubbleLeftRightIcon,
  TrashIcon,
  PencilSquareIcon,
  ChevronRightIcon
} from "@heroicons/react/24/outline";

export default async function MentorAssignmentPage() {
    try {
        const assignmentsRaw = await prisma.studentmentor.findMany({
            include: {
                student: true,
                staff: true
            },
            orderBy: { Created: 'desc' }
        });

        const assignments = assignmentsRaw.map(sm => ({
            StudentMentorID: sm.StudentMentorID,
            StudentName: sm.student.StudentName,
            MentorName: sm.staff.StaffName,
            FromDate: sm.FromDate,
            ToDate: sm.ToDate,
            Description: sm.Description
        }));

        return (
            <div className="space-y-10 p-2">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Mentorship Pairs</h1>
                        <p className="text-slate-500 text-sm font-medium mt-1">Configure and monitor the active academic relationships between faculty and students.</p>
                    </div>
                    <Link 
                        href="/Admin/studentmentor/new"
                        className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all flex items-center gap-2"
                    >
                        Create New Assignment
                    </Link>
                </div>
                
                {/* Assignment Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {assignments.length > 0 ? (
                        assignments.map((item) => (
                            <div 
                                key={item.StudentMentorID} 
                                className="bg-white border border-slate-200 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all group overflow-hidden flex flex-col"
                            >
                                {/* Pairing Header */}
                                <div className="p-8 pb-4 flex items-center justify-between gap-6">
                                    {/* Student */}
                                    <div className="flex-1 flex flex-col items-center text-center">
                                        <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-3 shadow-inner">
                                            <UserIcon className="w-8 h-8" />
                                        </div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Student</p>
                                        <h4 className="text-sm font-black text-slate-900 leading-tight">{item.StudentName}</h4>
                                    </div>

                                    {/* Link Icon */}
                                    <div className="shrink-0 flex flex-col items-center gap-2">
                                        <div className="px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-[9px] font-black text-slate-400 uppercase tracking-tighter">
                                            ID #{item.StudentMentorID}
                                        </div>
                                        <div className="w-12 h-12 rounded-full border-2 border-dashed border-slate-200 flex items-center justify-center text-slate-300 group-hover:border-indigo-200 group-hover:text-indigo-400 transition-colors">
                                            <ArrowsRightLeftIcon className="w-6 h-6" />
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                                            item.ToDate 
                                                ? 'bg-slate-50 text-slate-400 border-slate-100' 
                                                : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                                        }`}>
                                            {item.ToDate ? 'Completed' : 'Active'}
                                        </span>
                                    </div>

                                    {/* Mentor */}
                                    <div className="flex-1 flex flex-col items-center text-center">
                                        <div className="w-16 h-16 rounded-2xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 mb-3 shadow-inner">
                                            <UserGroupIcon className="w-8 h-8" />
                                        </div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Mentor</p>
                                        <h4 className="text-sm font-black text-slate-900 leading-tight">{item.MentorName}</h4>
                                    </div>
                                </div>

                                {/* Details Body */}
                                <div className="px-8 py-6 space-y-4">
                                    <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-50">
                                        <div className="flex items-start gap-3">
                                            <ChatBubbleLeftRightIcon className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                                            <p className="text-xs font-semibold text-slate-500 italic leading-relaxed">
                                                "{item.Description || 'Academic mentorship focus with regular weekly check-ins.'}"
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 text-xs font-bold text-slate-400 px-1">
                                        <div className="flex items-center gap-1.5 grayscale opacity-70">
                                            <CalendarDaysIcon className="w-4 h-4" />
                                            Started: {item.FromDate ? new Date(item.FromDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A'}
                                        </div>
                                    </div>
                                </div>

                                {/* Footer Actions */}
                                <div className="mt-auto bg-slate-50 border-t border-slate-100 p-4 px-8 flex justify-between items-center">
                                    <div className="flex gap-2">
                                        <Link 
                                            href={`/Admin/studentmentor/${item.StudentMentorID}/details`}
                                            className="p-2 bg-white border border-slate-200 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all shadow-sm"
                                            title="View Details"
                                        >
                                            <ChevronRightIcon className="w-5 h-5" />
                                        </Link>
                                        <Link 
                                            href={`/Admin/studentmentor/${item.StudentMentorID}`}
                                            className="p-2 bg-white border border-slate-200 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all shadow-sm"
                                            title="Edit Assignment"
                                        >
                                            <PencilSquareIcon className="w-5 h-5" />
                                        </Link>
                                    </div>
                                    <form action={async () => {
                                        "use server";
                                        await deleteStudentMentor(item.StudentMentorID);
                                    }} className="m-0">
                                        <button 
                                            type="submit"
                                            className="p-2 bg-white border border-slate-200 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all shadow-sm"
                                            title="Remove Assignment"
                                        >
                                            <TrashIcon className="w-5 h-5" />
                                        </button>
                                    </form>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full py-20 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
                            <ArrowsRightLeftIcon className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                            <p className="text-slate-500 font-bold">No mentorship assignments found.</p>
                            <p className="text-slate-400 text-sm mt-1">Link your first student to a mentor to see pairings here.</p>
                        </div>
                    )}
                </div>
            </div>
        );
    } catch (error) {
        console.error("Database error:", error);
        return (
            <div className="p-10 bg-rose-50 border border-rose-100 rounded-3xl text-rose-800">
                <h2 className="text-xl font-black mb-2 tracking-tight uppercase tracking-widest">Connection Failure</h2>
                <p className="font-medium text-sm">Prisma was unable to map the Mentorship relationship. Check your table associations.</p>
            </div>
        );
    }
}