import { prisma } from '@/lib/prisma';
import {
  UsersIcon, UserGroupIcon, CalendarIcon,
  ExclamationTriangleIcon,
  ArrowRightIcon, ClockIcon, ChartBarIcon, DocumentTextIcon
} from "@heroicons/react/24/outline";
import Link from 'next/link';

export default async function AdminDashboard() {
  // Database fetching logic
  const totalStudents = await prisma.student.count();
  const totalMentors = await prisma.staff.count({
    where: { RoleID: 2 }
  });
  const totalSessions = await prisma.studentmentoring.count();
  
  // Advanced Insights
  const highStressCount = await prisma.studentmentoring.count({ where: { StressLevel: 'High' } });
  const absentCount = await prisma.studentmentoring.count({ where: { AttendanceStatus: 'Absent' } });

  const recentSessions = await prisma.studentmentoring.findMany({
    take: 5,
    orderBy: { DateOfMentoring: 'desc' },
    include: {
      studentmentor: {
        include: {
          student: true,
          staff: true
        }
      }
    }
  });

  return (
    <div className="p-4 md:p-8 bg-slate-50 min-h-screen space-y-8 font-sans">

      {/* Hero Section */}
      <div className="relative rounded-[2rem] overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl p-10 md:p-14 mb-10 group">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 opacity-50 blur-3xl z-0 transition-opacity duration-700 group-hover:opacity-80"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4 leading-tight">
              Command <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Center</span>
            </h1>
            <p className="text-slate-400 text-lg font-medium leading-relaxed">
              Welcome back to your comprehensive dashboard. Monitor student well-being, manage staff assignments, and track overall institutional health in real-time.
            </p>
          </div>
          <div className="shrink-0 flex gap-4">
            <Link href="/Admin/studentmentoring/new" className="bg-white text-slate-900 px-6 py-3 rounded-2xl font-bold text-sm hover:bg-slate-100 hover:scale-105 transition-all shadow-xl flex items-center gap-2">
              <DocumentTextIcon className="w-5 h-5" /> Quick Log
            </Link>
          </div>
        </div>
      </div>

      {/* Top Level Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1 */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between group">
          <div className="flex justify-between items-start mb-6">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
              <UsersIcon className="w-6 h-6" />
            </div>
            <span className="bg-slate-50 border border-slate-100 text-slate-500 text-[10px] font-black tracking-widest px-3 py-1 rounded-full uppercase">Total</span>
          </div>
          <div>
            <h3 className="text-4xl font-black text-slate-800 tracking-tight">{totalStudents}</h3>
            <p className="text-sm font-bold text-slate-400 mt-1 uppercase tracking-wider">Students Enrolled</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between group">
          <div className="flex justify-between items-start mb-6">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
              <UserGroupIcon className="w-6 h-6" />
            </div>
            <span className="bg-slate-50 border border-slate-100 text-slate-500 text-[10px] font-black tracking-widest px-3 py-1 rounded-full uppercase">Active</span>
          </div>
          <div>
            <h3 className="text-4xl font-black text-slate-800 tracking-tight">{totalMentors}</h3>
            <p className="text-sm font-bold text-slate-400 mt-1 uppercase tracking-wider">Staff Mentors</p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between group">
          <div className="flex justify-between items-start mb-6">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
              <CalendarIcon className="w-6 h-6" />
            </div>
            <span className="bg-emerald-50 text-emerald-600 border border-emerald-100 text-[10px] font-black tracking-widest px-3 py-1 rounded-full uppercase">Logs</span>
          </div>
          <div>
            <h3 className="text-4xl font-black text-slate-800 tracking-tight">{totalSessions}</h3>
            <p className="text-sm font-bold text-slate-400 mt-1 uppercase tracking-wider">Total Sessions</p>
          </div>
        </div>

        {/* Card 4 - Alert Metric */}
        <div className="bg-gradient-to-br from-rose-500 to-red-600 rounded-3xl p-6 shadow-lg shadow-rose-200 hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between group relative overflow-hidden">
          <div className="absolute right-0 bottom-0 opacity-10 blur-xl">
             <ExclamationTriangleIcon className="w-40 h-40 text-white" />
          </div>
          <div className="relative z-10 flex justify-between items-start mb-6">
            <div className="w-12 h-12 rounded-2xl bg-white/20 text-white flex items-center justify-center shrink-0 backdrop-blur-md">
              <ExclamationTriangleIcon className="w-6 h-6" />
            </div>
            <span className="bg-white/20 text-white border border-white/20 text-[10px] font-black tracking-widest px-3 py-1 rounded-full uppercase backdrop-blur-md">Need Care</span>
          </div>
          <div className="relative z-10">
            <h3 className="text-4xl font-black text-white tracking-tight">{highStressCount}</h3>
            <p className="text-sm font-bold text-rose-100 mt-1 uppercase tracking-wider">High Stress Cases</p>
          </div>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mt-4">
        
        {/* Left Column: Recent Mentoring Feed */}
        <div className="xl:col-span-2 space-y-6">
          <div className="flex justify-between items-end mb-2">
            <div>
              <h2 className="text-lg font-black text-slate-800 uppercase tracking-tight">Mentoring Activity</h2>
              <p className="text-sm font-semibold text-slate-400">The latest filed session logs</p>
            </div>
            <Link href="/Admin/studentmentoring" className="text-sm font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 group">
              View Directory <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-2 overflow-hidden">
            {recentSessions.length === 0 ? (
              <div className="p-16 text-center text-slate-400 font-bold">No sessions recorded yet.</div>
            ) : (
              <ul className="divide-y divide-slate-100">
                {recentSessions.map((session, i) => (
                  <li key={session.StudentMentoringID} className={`p-4 hover:bg-slate-50 transition-colors ${i === 0 ? 'bg-indigo-50/30' : ''} rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 m-1`}>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 font-black text-sm shrink-0 uppercase">
                        {session.studentmentor.student.StudentName.substring(0, 2)}
                      </div>
                      <div>
                        <Link href={`/Admin/studentmentoring/${session.StudentMentoringID}/details`} className="font-bold text-slate-900 text-sm hover:text-indigo-600 transition-colors">
                          {session.studentmentor.student.StudentName} <span className="text-slate-400 font-medium">with</span> {session.studentmentor.staff.StaffName}
                        </Link>
                        <p className="text-xs text-slate-500 font-medium mt-1 truncate max-w-sm">
                          "{session.IssuesDiscussed || 'Reviewing academic progress'}"
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center sm:justify-end gap-3 shrink-0 pl-16 sm:pl-0">
                       <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase ${
                          session.StressLevel === 'High' ? 'bg-rose-100 text-rose-700' :
                          session.StressLevel === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                       }`}>
                         {session.StressLevel} Stress
                       </span>
                       <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-lg">
                         <ClockIcon className="w-3 h-3" />
                         {session.DateOfMentoring ? new Date(session.DateOfMentoring).toLocaleDateString(undefined, { month: 'short', day: 'numeric'}) : 'N/A'}
                       </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Right Column: Platform Health */}
        <div className="space-y-6">
          <div className="flex justify-between items-end mb-2">
            <div>
              <h2 className="text-lg font-black text-slate-800 uppercase tracking-tight">Health Metrics</h2>
              <p className="text-sm font-semibold text-slate-400">Key performance indicators</p>
            </div>
          </div>
          
          <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-6 space-y-8">
            
            {/* Metric 1 */}
            <div>
              <div className="flex justify-between items-end mb-2">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <ChartBarIcon className="w-5 h-5 text-indigo-500" /> General Well-being
                </div>
                <span className="text-sm font-black text-slate-900">{totalSessions > 0 ? Math.round(((totalSessions - highStressCount)/totalSessions)*100) : 0}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 mb-1 overflow-hidden">
                <div className="bg-indigo-500 h-3 rounded-full" style={{ width: `${totalSessions > 0 ? Math.round(((totalSessions - highStressCount)/totalSessions)*100) : 0}%` }}></div>
              </div>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Percentage of non-high stress logs</p>
            </div>

            {/* Metric 2 */}
            <div>
              <div className="flex justify-between items-end mb-2">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <ChartBarIcon className="w-5 h-5 text-emerald-500" /> Attendance Rate
                </div>
                <span className="text-sm font-black text-slate-900">{totalSessions > 0 ? Math.round(((totalSessions - absentCount)/totalSessions)*100) : 0}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 mb-1 overflow-hidden">
                <div className="bg-emerald-500 h-3 rounded-full" style={{ width: `${totalSessions > 0 ? Math.round(((totalSessions - absentCount)/totalSessions)*100) : 0}%` }}></div>
              </div>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Overall Mentee Presence</p>
            </div>

            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 mt-6">
                <h4 className="text-xs font-black text-amber-800 uppercase tracking-wide mb-1 flex items-center gap-1">
                  System Tip
                </h4>
                <p className="text-xs font-medium text-amber-700/80 leading-relaxed">
                  Regularly monitoring the high stress indicator helps prioritize interventions. Consider reaching out to mentors with multiple high stress alerts.
                </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
