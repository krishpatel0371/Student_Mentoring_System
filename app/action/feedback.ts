'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function submitFeedback(prevState: any, formData: FormData) {
    const studentId = formData.get('studentId') as string;
    const rating = formData.get('rating') as string;
    const comments = formData.get('comments') as string;
    const isAnonymous = formData.get('isAnonymous') === 'on';

    if (!rating) {
        return { message: 'Please provide a rating.' };
    }

    try {
        await prisma.feedback.create({
            data: {
                // If anonymous, we can still link it but we rely on the app UI to hide the name
                StudentID: studentId ? parseInt(studentId, 10) : null,
                Rating: parseInt(rating, 10),
                Comments: comments || null,
                IsAnonymous: isAnonymous
            }
        });

        return { success: true, message: 'Feedback submitted successfully!' };
    } catch (error) {
        console.error('Feedback error:', error);
        return { message: 'Failed to submit feedback.' };
    }
}
