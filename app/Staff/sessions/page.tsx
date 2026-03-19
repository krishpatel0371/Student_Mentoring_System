import { prisma } from '@/lib/prisma';
import SessionManagerClient from './SessionManagerClient';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function SessionManagementPage() {
    const cookieStore = await cookies();
    const userIdCookie = cookieStore.get('user_id');
    const userRole = cookieStore.get('user_role')?.value;

    if (!userIdCookie || userRole !== 'Staff') {
        redirect('/');
    }

    const currentStaffId = parseInt(userIdCookie.value, 10);

    // 1. Fetch Existing Sessions History
    const sessionsRaw = await prisma.studentmentoring.findMany({
        where: {
            studentmentor: {
                StaffID: currentStaffId
            }
        },
        include: {
            studentmentor: {
                include: { student: true }
            }
        },
        orderBy: { DateOfMentoring: 'desc' }
    });

    const sessions = sessionsRaw.map(sm => ({
        DateOfMentoring: sm.DateOfMentoring,
        StudentName: sm.studentmentor.student.StudentName,
        IssuesDiscussed: sm.IssuesDiscussed,
        AttendanceStatus: sm.AttendanceStatus,
        StressLevel: sm.StressLevel
    }));

    // 2. Fetch My Mentees for Dropdown
    const menteesRaw = await prisma.studentmentor.findMany({
        where: { StaffID: currentStaffId },
        include: { student: true }
    });

    const mentees = menteesRaw.map(m => ({
        StudentMentorID: m.StudentMentorID,
        StudentName: m.student.StudentName
    }));

    return <SessionManagerClient sessions={sessions} mentees={mentees} />;
}
