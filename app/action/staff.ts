"use server";
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function addStaff(formData: FormData) {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const mobile = formData.get("mobile") as string;
    const roleId = formData.get("roleId") as string;
    const description = formData.get("description") as string;
    const password = formData.get("password") as string;

    await prisma.staff.create({
        data: {
            StaffName: name,
            EmailAddress: email || null,
            MobileNo: mobile || null,
            RoleID: parseInt(roleId, 10),
            Description: description || null,
            Password: password
        }
    });

    revalidatePath("/Admin/Staff");
    redirect("/Admin/Staff");
}

export async function updateStaff(formData: FormData) {
    const id = formData.get("id") as string;
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const mobile = formData.get("mobile") as string;
    const roleId = formData.get("roleId") as string;
    const description = formData.get("description") as string;
    const password = formData.get("password") as string;

    const staffId = parseInt(id, 10);

    if (password && password.trim() !== "") {
        await prisma.staff.update({
            where: { StaffID: staffId },
            data: {
                StaffName: name,
                EmailAddress: email || null,
                MobileNo: mobile || null,
                RoleID: parseInt(roleId, 10),
                Description: description || null,
                Password: password
            }
        });
    } else {
        await prisma.staff.update({
            where: { StaffID: staffId },
            data: {
                StaffName: name,
                EmailAddress: email || null,
                MobileNo: mobile || null,
                RoleID: parseInt(roleId, 10),
                Description: description || null
            }
        });
    }

    revalidatePath("/Admin/Staff");
    redirect("/Admin/Staff");
}

export async function deleteStaff(id: number) {
    await prisma.staff.delete({
        where: { StaffID: id }
    });
    revalidatePath("/Admin/Staff");
}
