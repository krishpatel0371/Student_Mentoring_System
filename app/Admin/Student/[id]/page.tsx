import { prisma } from '@/lib/prisma';
import { addStudent, updateStudent } from '@/app/action/students';
import { redirect } from 'next/navigation';

export default async function StudentFormPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const isEdit = id !== 'new';
    let student: any = null;

    // 1. Fetch Roles for the dropdown
    const roles = await prisma.role.findMany();
    
    // 2. If editing, fetch existing student data
    if (isEdit) {
        student = await prisma.student.findUnique({
            where: { StudentID: parseInt(id, 10) }
        });
        if (!student) redirect('/Admin/Student');
    }

    return (
        <div className="max-w-2xl mx-auto p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <h1 className="text-xl font-bold text-slate-900 mb-6">
                {isEdit ? 'Edit Student' : 'Add New Student'}
            </h1>

            <form action={isEdit ? updateStudent : addStudent} className="space-y-4">
                {/* Hidden ID field for updates */}
                {isEdit && <input type="hidden" name="id" value={student.StudentID} />}

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                    <input 
                        name="name" 
                        defaultValue={student?.StudentName}
                        className="w-full border border-slate-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none" 
                        required 
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Enrollment No.</label>
                        <input 
                            name="enrollment" 
                            defaultValue={student?.EnrollmentNo}
                            className="w-full border border-slate-300 rounded-lg p-2 text-sm" 
                            required 
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Mobile No.</label>
                        <input 
                            name="mobile" 
                            defaultValue={student?.MobileNo}
                            className="w-full border border-slate-300 rounded-lg p-2 text-sm" 
                            required 
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                    {isEdit && student?.Password && (
                        <div className="mb-2">
                            <label className="block text-xs font-medium text-slate-500 mb-1">Current Password</label>
                            <div className="w-full border border-slate-300 rounded-lg p-2 text-sm font-mono bg-slate-50 text-slate-900">
                                {student.Password}
                            </div>
                        </div>
                    )}
                    <input 
                        type={isEdit ? "password" : "text"}
                        name="password" 
                        placeholder={isEdit ? "Enter new password (leave blank to keep current)" : "Enter password"}
                        className="w-full border border-slate-300 rounded-lg p-2 text-sm font-mono" 
                        required={!isEdit}
                    />
                    {isEdit && (
                        <p className="text-xs text-slate-500 mt-1">Leave blank to keep current password</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Assign Role</label>
                    <select 
                        name="roleId" 
                        defaultValue={student?.RoleID}
                        className="w-full border border-slate-300 rounded-lg p-2 text-sm bg-white"
                        required
                    >
                        <option value="">Select a role</option>
                        {roles.map((role) => (
                            <option key={role.RoleID} value={role.RoleID}>
                                {role.RoleName}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex gap-3 pt-4 border-t border-slate-100">
                    <button 
                        type="submit" 
                        className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors"
                    >
                        {isEdit ? 'Save Changes' : 'Create Student'}
                    </button>
                    <a 
                        href="/Admin/Student" 
                        className="bg-slate-100 text-slate-600 px-6 py-2 rounded-lg text-sm font-semibold hover:bg-slate-200 transition-colors"
                    >
                        Cancel
                    </a>
                </div>
            </form>
        </div>
    );
}