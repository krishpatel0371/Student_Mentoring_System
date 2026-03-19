"use server";
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';

export async function addStudentMentoring(formData: FormData) {
    const studentMentorId = formData.get("studentMentorId") as string;
    const dateOfMentoring = formData.get("dateOfMentoring") as string;
    const issuesDiscussed = formData.get("issuesDiscussed") as string;
    const attendanceStatus = formData.get("attendanceStatus") as string;
    const stressLevel = formData.get("stressLevel") as string;
    const learnerType = formData.get("learnerType") as string;
    const isParentPresent = formData.get("isParentPresent") === "true";
    const sourcePath = formData.get("sourcePath") as string; // Explicit redirect path

    await prisma.studentmentoring.create({
        data: {
            StudentMentorID: parseInt(studentMentorId, 10),
            DateOfMentoring: dateOfMentoring ? new Date(dateOfMentoring) : null,
            IssuesDiscussed: issuesDiscussed || null,
            AttendanceStatus: attendanceStatus as any || null,
            StressLevel: stressLevel as any || null,
            LearnerType: learnerType as any || null,
            IsParentPresent: isParentPresent
        }
    });

    if (sourcePath && sourcePath.includes("/Staff/")) {
        revalidatePath("/Staff/sessions");
        redirect("/Staff/sessions");
    } else {
        revalidatePath("/Admin/studentmentoring");
        redirect("/Admin/studentmentoring");
    }
}

export async function updateStudentMentoring(formData: FormData) {
    const id = formData.get("id") as string;
    const studentMentorId = formData.get("studentMentorId") as string;
    const dateOfMentoring = formData.get("dateOfMentoring") as string;
    const issuesDiscussed = formData.get("issuesDiscussed") as string;
    const attendanceStatus = formData.get("attendanceStatus") as string;
    const stressLevel = formData.get("stressLevel") as string;
    const learnerType = formData.get("learnerType") as string;
    const isParentPresent = formData.get("isParentPresent") === "true";
    const sourcePath = formData.get("sourcePath") as string; // Explicit redirect path

    await prisma.studentmentoring.update({
        where: { StudentMentoringID: parseInt(id, 10) },
        data: {
            StudentMentorID: parseInt(studentMentorId, 10),
            DateOfMentoring: dateOfMentoring ? new Date(dateOfMentoring) : null,
            IssuesDiscussed: issuesDiscussed || null,
            AttendanceStatus: attendanceStatus as any || null,
            StressLevel: stressLevel as any || null,
            LearnerType: learnerType as any || null,
            IsParentPresent: isParentPresent
        }
    });

    if (sourcePath && sourcePath.includes("/Staff/")) {
        revalidatePath("/Staff/sessions");
        redirect("/Staff/sessions");
    } else {
        revalidatePath("/Admin/studentmentoring");
        redirect("/Admin/studentmentoring");
    }
}

export async function deleteStudentMentoring(id: number) {
    await prisma.studentmentoring.delete({
        where: { StudentMentoringID: id }
    });
    
    // Fallback logic not strictly needed because headers works, but just in case
    try {
        const referer = (await headers()).get("referer") || "";
        if (referer.includes("/Staff/")) {
            revalidatePath("/Staff/sessions");
            return; // Don't redirect on delete, usually delete button is inline
        }
    } catch(e) {}
    
    revalidatePath("/Admin/studentmentoring");
}
