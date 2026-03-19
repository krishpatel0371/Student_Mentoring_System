import { prisma } from '@/lib/prisma';
import { deleteStudent } from '@/app/action/students';
import Link from 'next/link';
import { 
  UserIcon, 
  IdentificationIcon, 
  TagIcon,
  TrashIcon,
  PencilSquareIcon,
  ChevronRightIcon
} from "@heroicons/react/24/outline";

export default async function UserPage() {
    try {
        const studentsRaw = await prisma.student.findMany({
            include: { role: true },
            orderBy: { StudentName: 'asc' }
        });

        const students = studentsRaw.map(s => ({
            StudentID: s.StudentID,
            StudentName: s.StudentName,
            EnrollmentNo: s.EnrollmentNo,
            RoleName: s.role.RoleName,
            MobileNo: s.MobileNo
        }));

        return (
            <div className="space-y-10 p-2">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Student Directory</h1>
                        <p className="text-slate-500 text-sm font-medium mt-1">Manage institutional enrollment and student access levels.</p>
                    </div>
                    <Link 
                        href="/Admin/Student/new"
                        className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all flex items-center gap-2"
                    >
                        Add New Student
                    </Link>
                </div>
                
                {/* Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {students.map((student) => (
                        <div 
                            key={student.StudentID} 
                            className="bg-white border border-slate-200 rounded-[2rem] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col overflow-hidden group"
                        >
                            {/* Card Content */}
                            <div className="p-6 flex flex-col items-center text-center">
                                <div className="w-20 h-20 rounded-3xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors duration-300 mb-4 border border-slate-100 shadow-inner">
                                    <UserIcon className="w-10 h-10" />
                                </div>
                                <h3 className="text-lg font-black text-slate-900 tracking-tight mb-1">{student.StudentName}</h3>
                                <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                                    <IdentificationIcon className="w-3.5 h-3.5" />
                                    {student.EnrollmentNo}
                                </div>
                                
                                <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tighter bg-indigo-50 text-indigo-700 border border-indigo-100">
                                    {student.RoleName}
                                </span>
                            </div>

                            {/* Info Rows */}
                            <div className="px-6 pb-6 space-y-3">
                                <div className="flex justify-between items-center py-2 border-t border-slate-50">
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Student ID</span>
                                    <span className="text-sm font-bold text-slate-600">#{student.StudentID}</span>
                                </div>
                                <div className="flex justify-between items-center py-2 border-t border-slate-50">
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Mobile</span>
                                    <span className="text-sm font-bold text-slate-600">{student.MobileNo || 'N/A'}</span>
                                </div>
                            </div>

                            {/* Actions Footer */}
                            <div className="mt-auto bg-slate-50 border-t border-slate-100 p-4 px-6 flex justify-between items-center gap-3">
                                <div className="flex gap-2">
                                    <Link 
                                        href={`/Admin/Student/${student.StudentID}/details`}
                                        className="p-2 bg-white border border-slate-200 text-slate-400 hover:text-blue-600 hover:border-blue-100 hover:bg-blue-50 rounded-xl transition-all shadow-sm"
                                        title="Details"
                                    >
                                        <ChevronRightIcon className="w-5 h-5" />
                                    </Link>
                                    <Link 
                                        href={`/Admin/Student/${student.StudentID}`}
                                        className="p-2 bg-white border border-slate-200 text-slate-400 hover:text-indigo-600 hover:border-indigo-100 hover:bg-indigo-50 rounded-xl transition-all shadow-sm"
                                        title="Edit"
                                    >
                                        <PencilSquareIcon className="w-5 h-5" />
                                    </Link>
                                </div>
                                <form action={async () => {
                                    "use server";
                                    await deleteStudent(student.StudentID);
                                }} className="m-0">
                                    <button 
                                        type="submit"
                                        className="p-2 bg-white border border-slate-200 text-slate-400 hover:text-rose-600 hover:border-rose-100 hover:bg-rose-50 rounded-xl transition-all shadow-sm"
                                        title="Delete"
                                    >
                                        <TrashIcon className="w-5 h-5" />
                                    </button>
                                </form>
                            </div>
                        </div>
                    ))}
                </div>

                {students.length === 0 && (
                    <div className="py-20 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
                        <UserIcon className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                        <p className="text-slate-500 font-bold">No students found.</p>
                        <p className="text-slate-400 text-sm mt-1">Try adding your first student to get started.</p>
                    </div>
                )}
            </div>
        );
    } catch (error) {
        return (
            <div className="p-10 bg-rose-50 border border-rose-100 rounded-3xl text-rose-800">
                <h2 className="text-xl font-black mb-2 tracking-tight uppercase">Database Error</h2>
                <p className="font-medium text-sm">Failed to retrieve student records. Please verify your prisma connection.</p>
            </div>
        );
    }
}