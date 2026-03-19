import { prisma } from '@/lib/prisma';
import { 
  ChatBubbleBottomCenterTextIcon, 
  BeakerIcon, 
  FaceSmileIcon,
  FaceFrownIcon,
  UserCircleIcon
} from "@heroicons/react/24/outline";
import { deleteStudentMentoring } from '@/app/action/studentmentoring';
import Link from 'next/link';

async function getMentoringSessions() {
  try {
    const rowsRaw = await prisma.studentmentoring.findMany({
      include: {
        studentmentor: {
          include: { student: true, staff: true }
        }
      },
      orderBy: { DateOfMentoring: 'desc' }
    });

    return rowsRaw.map((sm) => ({
        StudentMentoringID: sm.StudentMentoringID,
        StudentName: sm.studentmentor.student.StudentName,
        MentorName: sm.studentmentor.staff.StaffName,
        DateOfMentoring: sm.DateOfMentoring,
        IssuesDiscussed: sm.IssuesDiscussed,
        AttendanceStatus: sm.AttendanceStatus,
        StressLevel: sm.StressLevel,
        LearnerType: sm.LearnerType,
        IsParentPresent: sm.IsParentPresent ? 1 : 0
    }));
  } catch (error) {
    console.error("Database error:", error);
    return [];
  }
}

export default async function MentoringPage() {
  const sessions = await getMentoringSessions();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            Mentoring Sessions
          </h1>
          <p className="text-slate-500 text-sm mt-1 max-w-xl">
            A clear timeline of every student–mentor conversation, with stress and attendance insights at a glance.
          </p>
        </div>
        <div className="flex flex-col items-start gap-3 sm:items-end sm:flex-row sm:gap-4">
          <div className="flex gap-2 text-[11px] font-semibold">
            <span className="flex items-center gap-1 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full border border-emerald-100">
              <FaceSmileIcon className="w-4 h-4" /> Low Stress
            </span>
            <span className="flex items-center gap-1 bg-rose-50 text-rose-700 px-3 py-1.5 rounded-full border border-rose-100">
              <FaceFrownIcon className="w-4 h-4" /> High Stress
            </span>
          </div>
          <div className="flex items-center gap-3">
            <p className="hidden text-[11px] text-slate-400 font-medium sm:block">
              Total sessions: <span className="font-semibold text-slate-700">{sessions.length}</span>
            </p>
            <Link 
              href="/Admin/studentmentoring/new"
              className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-sm hover:bg-indigo-700 hover:shadow-md transition-all"
            >
              Add Session
            </Link>
          </div>
        </div>
      </div>

      {/* Sessions Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {sessions.map((session) => (
          <div
            key={session.StudentMentoringID}
            className="bg-gradient-to-br from-indigo-50/40 via-white to-slate-50/40 border border-slate-200/70 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col overflow-hidden"
          >
            <div className="p-6 flex flex-col lg:flex-row lg:items-start justify-between gap-6">
              
              {/* Left Side: Names and Date */}
              <div className="flex items-start gap-4 min-w-[250px]">
                <div className="h-12 w-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-sm shrink-0">
                   <UserCircleIcon className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{session.StudentName}</h3>
                  <p className="text-xs text-slate-500 flex items-center mt-1">
                    Mentor: <span className="text-indigo-600 font-semibold ml-1">{session.MentorName}</span>
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                      {session.DateOfMentoring ? new Date(session.DateOfMentoring).toLocaleDateString('en-US', { dateStyle: 'medium' }) : 'No Date'}
                    </p>
                    <span
                      className={`text-[10px] font-bold px-2 py-1 rounded-full border ${
                        session.AttendanceStatus === 'Absent'
                          ? 'bg-rose-50 text-rose-600 border-rose-100'
                          : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                      }`}
                    >
                      {session.AttendanceStatus === 'Absent' ? 'Absent' : 'Present'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Middle Side: Discussion and Tags */}
              <div className="flex-1 lg:border-l lg:border-slate-100 lg:pl-6 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100/60">
                <div className="flex items-start gap-2 text-slate-600 mb-3">
                  <ChatBubbleBottomCenterTextIcon className="w-4 h-4 mt-0.5 shrink-0 text-slate-400" />
                  <p className="text-sm italic leading-relaxed">
                    "{session.IssuesDiscussed || 'No issues recorded for this session.'}"
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-1 rounded-full">
                    TYPE: {session.LearnerType}
                  </span>
                  {session.IsParentPresent === 1 && (
                    <span className="bg-blue-50 text-blue-600 text-[10px] font-bold px-2 py-1 rounded-full border border-blue-100">
                      PARENT PRESENT
                    </span>
                  )}
                </div>
              </div>

              {/* Right Side: Indicators */}
              <div className="flex flex-col items-end gap-2 shrink-0 lg:border-l lg:border-slate-100 lg:pl-6 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100/60">
                <div className="text-right">
                  <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">
                    Stress Level
                  </p>
                  <div
                    className={`inline-block text-xs font-black px-3 py-1 rounded-full border ${
                      session.StressLevel === 'High'
                        ? 'bg-rose-50 text-rose-700 border-rose-100'
                        : session.StressLevel === 'Medium'
                        ? 'bg-amber-50 text-amber-700 border-amber-100'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-100'
                    }`}
                  >
                    {session.StressLevel}
                  </div>
                </div>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="bg-slate-50/50 border-t border-slate-200/60 p-3 px-6 flex flex-wrap justify-end items-center gap-3">
              <Link 
                href={`/Admin/studentmentoring/${session.StudentMentoringID}/details`}
                className="px-5 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-50 transition-colors shadow-sm"
              >
                View Details
              </Link>
              <Link 
                href={`/Admin/studentmentoring/${session.StudentMentoringID}`}
                className="px-5 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200"
              >
                Edit Session
              </Link>
              <form
                action={async () => {
                  "use server";
                  await deleteStudentMentoring(session.StudentMentoringID);
                }}
                className="m-0"
              >
                <button 
                  type="submit"
                  className="px-5 py-2 bg-rose-50 text-rose-600 rounded-xl text-xs font-bold hover:bg-rose-100 hover:text-rose-700 transition-colors shadow-sm"
                >
                  Delete
                </button>
              </form>
            </div>
          </div>
        ))}

        {sessions.length === 0 && (
          <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl p-16 text-center shadow-sm">
            <BeakerIcon className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-600 font-medium mb-2">
              No mentoring sessions have been logged yet.
            </p>
            <p className="text-slate-400 text-sm mb-6">
              Start by creating your first session to build a complete history.
            </p>
            <Link
              href="/Admin/studentmentoring/new"
              className="inline-flex items-center justify-center bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors"
            >
              Add first session
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}