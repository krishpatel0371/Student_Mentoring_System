import { prisma } from '@/lib/prisma';
import { ChartBarIcon } from "@heroicons/react/24/outline";
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import ExportButton from './ExportButton';

export default async function Reports() {
    const cookieStore = await cookies();
    const userIdCookie = cookieStore.get('user_id');
    const userRole = cookieStore.get('user_role')?.value;

    if (!userIdCookie || userRole !== 'Staff') {
        redirect('/');
    }

    const currentStaffId = parseInt(userIdCookie.value, 10);

    // Fetch active student mentors and their mentoring sessions
    const activeMentors = await prisma.studentmentor.findMany({
        where: { StaffID: currentStaffId, ToDate: null },
        include: {
            student: true,
            studentmentoring: true
        }
    });

    const stressMap: Record<string, number> = { 'Low': 1, 'Medium': 2, 'High': 3 };

    const reports = activeMentors.map(asm => {
        const total = asm.studentmentoring.length;
        const present = asm.studentmentoring.filter(sm => sm.AttendanceStatus === 'Present').length;
        const attendance = total === 0 ? 0 : Math.round((present / total) * 100);

        // Calculate average stress level manually since PostgreSQL can't average enums
        const validStressLevels = asm.studentmentoring
            .map(sm => sm.StressLevel ? stressMap[sm.StressLevel] : null)
            .filter(val => val !== null) as number[];

        let stressLabel = 'N/A';
        if (validStressLevels.length > 0) {
            const sum = validStressLevels.reduce((acc, val) => acc + val, 0);
            const avg = sum / validStressLevels.length;

            if (avg <= 1.66) stressLabel = 'Low';
            else if (avg <= 2.33) stressLabel = 'Medium';
            else stressLabel = 'High';
        }

        return {
            student: asm.student.StudentName,
            attendance: `${attendance}%`,
            attendanceVal: attendance,
            avgStress: stressLabel,
            sessions: total
        };
    });

    return (
        <div className="p-8 bg-[#F8F9FB] min-h-screen space-y-8 font-sans">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 tracking-tight">Student Reports</h1>
                    <p className="text-slate-500 text-sm font-medium">Performance and engagement analytics</p>
                </div>
                <ExportButton data={reports} />
            </div>

            <div className="bg-white p-6 rounded-[32px] border border-slate-50 shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-slate-400 text-xs uppercase tracking-wider border-b border-slate-100">
                                <th className="pb-4 pl-4">Student Name</th>
                                <th className="pb-4">Attendance</th>
                                <th className="pb-4">Avg. Stress Level</th>
                                <th className="pb-4">Total Sessions</th>
                                <th className="pb-4 text-right pr-4">Deep Dive</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm font-medium text-slate-700">
                            {reports.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="py-8 text-center text-slate-400 italic">No reports found. Start mentoring first!</td>
                                </tr>
                            ) : reports.map((r, i) => (
                                <tr key={i} className="group hover:bg-slate-50 transition-colors">
                                    <td className="py-4 pl-4 font-bold text-slate-900">{r.student}</td>
                                    <td className="py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-24 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full ${r.attendanceVal < 75 ? 'bg-rose-500' : 'bg-emerald-500'}`}
                                                    style={{ width: r.attendance }}
                                                ></div>
                                            </div>
                                            <span className="text-xs font-bold text-slate-400">{r.attendance}</span>
                                        </div>
                                    </td>
                                    <td className="py-4">
                                        <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase ${r.avgStress === 'High' ? 'bg-rose-50 text-rose-600' :
                                            r.avgStress === 'Medium' ? 'bg-orange-50 text-orange-600' :
                                                r.avgStress === 'Low' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'
                                            }`}>
                                            {r.avgStress}
                                        </span>
                                    </td>
                                    <td className="py-4 pl-8">{r.sessions}</td>
                                    <td className="py-4 text-right pr-4">
                                        <button className="p-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors">
                                            <ChartBarIcon className="w-4 h-4" />
                                        </button>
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
