"use server";
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function addStudentMentor(formData: FormData) {
    const studentId = formData.get("studentId") as string;
    const staffId = formData.get("staffId") as string;
    const fromDate = formData.get("fromDate") as string;
    const toDate = formData.get("toDate") as string;
    const description = formData.get("description") as string;

    await prisma.studentmentor.create({
        data: {
            StudentID: parseInt(studentId, 10),
            StaffID: parseInt(staffId, 10),
            FromDate: new Date(fromDate),
            ToDate: toDate ? new Date(toDate) : null,
            Description: description || null
        }
    });

    revalidatePath("/Admin/studentmentor");
    redirect("/Admin/studentmentor");
}

export async function updateStudentMentor(formData: FormData) {
    const id = formData.get("id") as string;
    const studentId = formData.get("studentId") as string;
    const staffId = formData.get("staffId") as string;
    const fromDate = formData.get("fromDate") as string;
    const toDate = formData.get("toDate") as string;
    const description = formData.get("description") as string;

    await prisma.studentmentor.update({
        where: { StudentMentorID: parseInt(id, 10) },
        data: {
            StudentID: parseInt(studentId, 10),
            StaffID: parseInt(staffId, 10),
            FromDate: new Date(fromDate),
            ToDate: toDate ? new Date(toDate) : null,
            Description: description || null
        }
    });

    revalidatePath("/Admin/studentmentor");
    redirect("/Admin/studentmentor");
}

export async function deleteStudentMentor(id: number) {
    await prisma.studentmentor.delete({
        where: { StudentMentorID: id }
    });
    revalidatePath("/Admin/studentmentor");
}
