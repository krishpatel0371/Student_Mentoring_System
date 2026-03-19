import { prisma } from '@/lib/prisma';
import { addStudentMentor, updateStudentMentor } from '@/app/action/studentmentor';
import { redirect } from 'next/navigation';

export default async function StudentMentorFormPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const isEdit = id !== 'new';
    let assignment: any = null;

    // Fetch Students and Staff for dropdowns
    const students = await prisma.student.findMany({ orderBy: { StudentName: 'asc' } });
    const staff = await prisma.staff.findMany({ where: { RoleID: 2 }, orderBy: { StaffName: 'asc' } });
    
    // If editing, fetch existing assignment data
    if (isEdit) {
        assignment = await prisma.studentmentor.findUnique({
            where: { StudentMentorID: parseInt(id, 10) }
        });
        if (!assignment) redirect('/Admin/studentmentor');
    }

    // Format dates for input fields
    const formatDateForInput = (date: any) => {
        if (!date) return '';
        const d = new Date(date);
        return d.toISOString().split('T')[0];
    };

    return (
        <div className="max-w-2xl mx-auto p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <h1 className="text-xl font-bold text-slate-900 mb-6">
                {isEdit ? 'Edit Mentorship Assignment' : 'Assign New Mentor'}
            </h1>

            <form action={isEdit ? updateStudentMentor : addStudentMentor} className="space-y-4">
                {/* Hidden ID field for updates */}
                {isEdit && <input type="hidden" name="id" value={assignment.StudentMentorID} />}

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Student</label>
                    <select 
                        name="studentId" 
                        defaultValue={assignment?.StudentID}
                        className="w-full border border-slate-300 rounded-lg p-2 text-sm bg-white"
                        required
                    >
                        <option value="">Select a student</option>
                        {students.map((student) => (
                            <option key={student.StudentID} value={student.StudentID}>
                                {student.StudentName}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Mentor (Staff)</label>
                    <select 
                        name="staffId" 
                        defaultValue={assignment?.StaffID}
                        className="w-full border border-slate-300 rounded-lg p-2 text-sm bg-white"
                        required
                    >
                        <option value="">Select a mentor</option>
                        {staff.map((s) => (
                            <option key={s.StaffID} value={s.StaffID}>
                                {s.StaffName}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">From Date</label>
                        <input 
                            type="date"
                            name="fromDate" 
                            defaultValue={formatDateForInput(assignment?.FromDate)}
                            className="w-full border border-slate-300 rounded-lg p-2 text-sm" 
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">To Date (Optional)</label>
                        <input 
                            type="date"
                            name="toDate" 
                            defaultValue={formatDateForInput(assignment?.ToDate)}
                            className="w-full border border-slate-300 rounded-lg p-2 text-sm" 
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                    <textarea 
                        name="description" 
                        defaultValue={assignment?.Description}
                        className="w-full border border-slate-300 rounded-lg p-2 text-sm" 
                        rows={3}
                        placeholder="Additional notes about this mentorship assignment..."
                    />
                </div>

                <div className="flex gap-3 pt-4 border-t border-slate-100">
                    <button 
                        type="submit" 
                        className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors"
                    >
                        {isEdit ? 'Save Changes' : 'Create Assignment'}
                    </button>
                    <a 
                        href="/Admin/studentmentor" 
                        className="bg-slate-100 text-slate-600 px-6 py-2 rounded-lg text-sm font-semibold hover:bg-slate-200 transition-colors"
                    >
                        Cancel
                    </a>
                </div>
            </form>
        </div>
    );
}
