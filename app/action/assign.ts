'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function assignStudents(studentIds: number[], mentorId: number) {
    if (!studentIds.length || !mentorId) {
        return { error: 'Please select students and a mentor.' };
    }

    try {
        const fromDate = new Date();

        const data = studentIds.map(sid => ({
            StudentID: sid,
            StaffID: mentorId,
            FromDate: fromDate,
            Description: 'Assigned by Admin'
        }));

        await prisma.studentmentor.createMany({
            data
        });

        revalidatePath('/Admin/assign');
        revalidatePath('/Admin/admindashboard');
        return { success: `Successfully assigned ${studentIds.length} students.` };
    } catch (error: any) {
        console.error('Assignment error:', error);
        return { error: 'Failed to assign students.' };
    }
}
