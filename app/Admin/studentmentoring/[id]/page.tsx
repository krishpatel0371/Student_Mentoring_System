import { prisma } from '@/lib/prisma';
import { addStudentMentoring, updateStudentMentoring } from '@/app/action/studentmentoring';
import { redirect } from 'next/navigation';

export default async function StudentMentoringFormPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const isEdit = id !== 'new';
    let session: any = null;

    // Fetch StudentMentor assignments for dropdown
    const assignmentsRaw = await prisma.studentmentor.findMany({
        include: { student: true, staff: true },
        orderBy: { student: { StudentName: 'asc' } }
    });

    const assignments = assignmentsRaw.map(a => ({
        StudentMentorID: a.StudentMentorID,
        StudentName: a.student.StudentName,
        MentorName: a.staff.StaffName
    }));
    
    // If editing, fetch existing session data
    if (isEdit) {
        session = await prisma.studentmentoring.findUnique({
            where: { StudentMentoringID: parseInt(id, 10) }
        });
        if (!session) redirect('/Admin/studentmentoring');
    }

    // Format date for input field
    const formatDateForInput = (date: any) => {
        if (!date) return '';
        const d = new Date(date);
        return d.toISOString().split('T')[0];
    };

    return (
        <div className="max-w-2xl mx-auto p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <h1 className="text-xl font-bold text-slate-900 mb-6">
                {isEdit ? 'Edit Mentoring Session' : 'Add New Mentoring Session'}
            </h1>

            <form action={isEdit ? updateStudentMentoring : addStudentMentoring} className="space-y-4">
                <input type="hidden" name="sourcePath" value="/Admin/studentmentoring" />
                {/* Hidden ID field for updates */}
                {isEdit && <input type="hidden" name="id" value={session.StudentMentoringID} />}

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Student-Mentor Assignment</label>
                    <select 
                        name="studentMentorId" 
                        defaultValue={session?.StudentMentorID}
                        className="w-full border border-slate-300 rounded-lg p-2 text-sm bg-white"
                        required
                    >
                        <option value="">Select a student-mentor pair</option>
                        {assignments.map((assignment) => (
                            <option key={assignment.StudentMentorID} value={assignment.StudentMentorID}>
                                {assignment.StudentName} - {assignment.MentorName}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Date of Mentoring</label>
                    <input 
                        type="date"
                        name="dateOfMentoring" 
                        defaultValue={formatDateForInput(session?.DateOfMentoring)}
                        className="w-full border border-slate-300 rounded-lg p-2 text-sm" 
                        required 
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Issues Discussed</label>
                    <textarea 
                        name="issuesDiscussed" 
                        defaultValue={session?.IssuesDiscussed}
                        className="w-full border border-slate-300 rounded-lg p-2 text-sm" 
                        rows={4}
                        placeholder="Describe the issues or topics discussed during this session..."
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Attendance Status</label>
                        <select 
                            name="attendanceStatus" 
                            defaultValue={session?.AttendanceStatus}
                            className="w-full border border-slate-300 rounded-lg p-2 text-sm bg-white"
                            required
                        >
                            <option value="">Select status</option>
                            <option value="Present">Present</option>
                            <option value="Absent">Absent</option>
                            <option value="Late">Late</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Stress Level</label>
                        <select 
                            name="stressLevel" 
                            defaultValue={session?.StressLevel}
                            className="w-full border border-slate-300 rounded-lg p-2 text-sm bg-white"
                            required
                        >
                            <option value="">Select level</option>
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Learner Type</label>
                        <select 
                            name="learnerType" 
                            defaultValue={session?.LearnerType}
                            className="w-full border border-slate-300 rounded-lg p-2 text-sm bg-white"
                        >
                            <option value="">Select type</option>
                            <option value="Visual">Visual</option>
                            <option value="Auditory">Auditory</option>
                            <option value="Kinesthetic">Kinesthetic</option>
                            <option value="Reading/Writing">Reading/Writing</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Parent Present</label>
                        <select 
                            name="isParentPresent" 
                            defaultValue={session?.IsParentPresent ? "true" : "false"}
                            className="w-full border border-slate-300 rounded-lg p-2 text-sm bg-white"
                            required
                        >
                            <option value="false">No</option>
                            <option value="true">Yes</option>
                        </select>
                    </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-slate-100">
                    <button 
                        type="submit" 
                        className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors"
                    >
                        {isEdit ? 'Save Changes' : 'Create Session'}
                    </button>
                    <a 
                        href="/Admin/studentmentoring" 
                        className="bg-slate-100 text-slate-600 px-6 py-2 rounded-lg text-sm font-semibold hover:bg-slate-200 transition-colors"
                    >
                        Cancel
                    </a>
                </div>
            </form>
        </div>
    );
}
