"use server";
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function addStudent(formData: FormData) {
    const name = formData.get("name") as string;
    const enrollment = formData.get("enrollment") as string;
    const roleId = formData.get("roleId") as string;
    const mobile = formData.get("mobile") as string;
    const password = formData.get("password") as string;

    await prisma.student.create({
        data: {
            StudentName: name,
            EnrollmentNo: enrollment,
            RoleID: parseInt(roleId, 10),
            MobileNo: mobile,
            Password: password,
        }
    });

    revalidatePath("/Admin/Student");
    redirect("/Admin/Student");
}

export async function updateStudent(formData: FormData) {
    const id = formData.get("id") as string;
    const name = formData.get("name") as string;
    const enrollment = formData.get("enrollment") as string;
    const roleId = formData.get("roleId") as string;
    const mobile = formData.get("mobile") as string;
    const password = formData.get("password") as string;

    const studentId = parseInt(id, 10);

    // If password is provided, update it; otherwise, don't change the password
    if (password && password.trim() !== "") {
        await prisma.student.update({
            where: { StudentID: studentId },
            data: {
                StudentName: name,
                EnrollmentNo: enrollment,
                RoleID: parseInt(roleId, 10),
                MobileNo: mobile,
                Password: password
            }
        });
    } else {
        await prisma.student.update({
            where: { StudentID: studentId },
            data: {
                StudentName: name,
                EnrollmentNo: enrollment,
                RoleID: parseInt(roleId, 10),
                MobileNo: mobile
            }
        });
    }

    revalidatePath("/Admin/Student");
    redirect("/Admin/Student");
}

export async function deleteStudent(id: number) {
    await prisma.student.delete({
        where: { StudentID: id }
    });
    revalidatePath("/Admin/Student");
}