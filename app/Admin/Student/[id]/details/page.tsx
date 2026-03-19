import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default async function StudentDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        
        const rawStudent = await prisma.student.findUnique({
            where: { StudentID: parseInt(id, 10) },
            include: { role: true }
        });
        
        if (!rawStudent) {
            redirect('/Admin/Student');
        }

        const student = {
            ...rawStudent,
            RoleName: rawStudent.role.RoleName
        };

        return (
            <div className="max-w-3xl mx-auto p-6 space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-slate-900">Student Details</h1>
                    <Link 
                        href="/Admin/Student"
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
                                    Student ID
                                </label>
                                <p className="text-sm font-medium text-slate-900">#{student.StudentID}</p>
                            </div>
                            
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                                    Full Name
                                </label>
                                <p className="text-sm font-medium text-slate-900">{student.StudentName}</p>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                                    Enrollment Number
                                </label>
                                <p className="text-sm font-medium text-slate-900">{student.EnrollmentNo}</p>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                                    Mobile Number
                                </label>
                                <p className="text-sm font-medium text-slate-900">{student.MobileNo}</p>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                                    Role
                                </label>
                                <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700">
                                    {student.RoleName}
                                </span>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                                    Role ID
                                </label>
                                <p className="text-sm font-medium text-slate-900">{student.RoleID}</p>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                                    Password
                                </label>
                                <p className="text-sm font-medium text-slate-900 font-mono bg-slate-50 px-2 py-1 rounded border border-slate-200">
                                    {student.Password || 'N/A'}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-slate-100 p-6 bg-slate-50">
                        <div className="flex gap-3">
                            <Link 
                                href={`/Admin/Student/${student.StudentID}`}
                                className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors"
                            >
                                Edit Student
                            </Link>
                            <Link 
                                href="/Admin/Student"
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
                <p>Error loading student details</p>
                <Link 
                    href="/Admin/Student"
                    className="text-indigo-600 hover:underline mt-4 inline-block"
                >
                    Back to Student List
                </Link>
            </div>
        );
    }
}
