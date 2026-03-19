'use server';

import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

export async function login(prevState: any, formData: FormData) {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    if (!email || !password) {
        return { message: 'Please enter both email and password.' };
    }

    try {
        const cookieStore = await cookies();

        // 1. Check Admin Table (Email)
        const admin = await prisma.admin.findUnique({
            where: {
                EmailAddress: email
            }
        });

        if (admin) {
            if (admin.Password === password) {
                // Set Cookies
                cookieStore.set('user_id', admin.AdminID.toString(), { httpOnly: true, secure: process.env.NODE_ENV === 'production' });
                cookieStore.set('user_role', admin.RoleID === 1 ? 'Admin' : 'Staff', { httpOnly: true, secure: process.env.NODE_ENV === 'production' });

                if (admin.RoleID === 1) {
                    redirect('/Admin/admindashboard');
                } else {
                    // Fallback, though Admin table usually implies Admin role
                    redirect('/Staff/staffdashboard');
                }
            } else {
                return { message: 'Invalid password.' };
            }
        }

        // 2. Check Staff Table (Email)
        const staff = await prisma.staff.findUnique({
            where: {
                EmailAddress: email
            }
        });

        if (staff) {
            if (staff.Password === password) {
                // Set Cookies
                cookieStore.set('user_id', staff.StaffID.toString(), { httpOnly: true, secure: process.env.NODE_ENV === 'production' });
                cookieStore.set('user_role', staff.RoleID === 1 ? 'Admin' : 'Staff', { httpOnly: true, secure: process.env.NODE_ENV === 'production' });

                if (staff.RoleID === 1) {
                    redirect('/Admin/admindashboard');
                } else {
                    redirect('/Staff/staffdashboard');
                }
            } else {
                return { message: 'Invalid password.' };
            }
        }

        // 3. Check Student Table (EnrollmentNo)
        // logic: The input `email` is used as EnrollmentNo for students
        const student = await prisma.student.findUnique({
            where: {
                EnrollmentNo: email
            }
        });

        if (student) {
            if (student.Password === password) {
                // Set Cookies
                cookieStore.set('user_id', student.StudentID.toString(), { httpOnly: true, secure: process.env.NODE_ENV === 'production' });
                cookieStore.set('user_role', 'Student', { httpOnly: true, secure: process.env.NODE_ENV === 'production' });

                redirect('/Student/studentdashboard');
            } else {
                return { message: 'Invalid password.' };
            }
        }

        return { message: 'User not found.' };

    } catch (error: any) {
        if (error.message === 'NEXT_REDIRECT') {
            throw error;
        }
        console.error('Login error:', error);

        return { message: 'Database error occurred.' };
    }
}

export async function logout() {
    const cookieStore = await cookies();
    cookieStore.delete('user_id');
    cookieStore.delete('user_role');
    redirect('/');
}

export async function getSessionUser() {
    const cookieStore = await cookies();
    const userId = cookieStore.get('user_id')?.value;
    const userRole = cookieStore.get('user_role')?.value;

    if (!userId || !userRole) {
        return null;
    }

    try {
        if (userRole === 'Admin') {
            const admin = await prisma.admin.findUnique({
                where: { AdminID: parseInt(userId) }
            });
            return { name: admin?.AdminName || 'Admin', role: 'Super Admin' };
        } else if (userRole === 'Staff') {
            const staff = await prisma.staff.findUnique({
                where: { StaffID: parseInt(userId) }
            });
            return { name: staff?.StaffName || 'Staff', role: 'Staff' };
        } else if (userRole === 'Student') {
            const student = await prisma.student.findUnique({
                where: { StudentID: parseInt(userId) }
            });
            return { name: student?.StudentName || 'Student', role: 'Student' };
        }
    } catch (error) {
        console.error("Error fetching session user:", error);
    }
    return null;
}
