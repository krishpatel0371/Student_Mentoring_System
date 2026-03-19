import { prisma } from '@/lib/prisma';
import AssignClient from './AssignClient';

export default async function AssignMentorPage() {
    // 1. Fetch Students who are NOT in an active mentorship
    const activeMentorships = await prisma.studentmentor.findMany({
        where: { ToDate: null },
        select: { StudentID: true }
    });
    const activeStudentIds = activeMentorships.map(m => m.StudentID);

    const studentsRaw = await prisma.student.findMany({
        where: {
            NOT: { StudentID: { in: activeStudentIds } }
        }
    });

    const unassignedStudents = studentsRaw.map(s => ({
        StudentID: s.StudentID,
        StudentName: s.StudentName,
        EnrollmentNo: s.EnrollmentNo
    }));

    // 2. Fetch Mentors (RoleID=2) and their LOAD
    const mentorsRaw = await prisma.staff.findMany({
        where: { RoleID: 2 },
        include: {
            studentmentor: {
                where: { ToDate: null }
            }
        }
    });

    const mentors = mentorsRaw.map(st => ({
        StaffID: st.StaffID,
        StaffName: st.StaffName,
        studentCount: st.studentmentor.length
    }));

    return (
        <AssignClient
            unassignedStudents={unassignedStudents}
            mentors={mentors}
        />
    );
}
