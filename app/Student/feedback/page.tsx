import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import FeedbackForm from './FeedbackFormClient';

export default async function FeedbackPage() {
    const cookieStore = await cookies();
    const userIdCookie = cookieStore.get('user_id');
    const userRole = cookieStore.get('user_role')?.value;

    if (!userIdCookie || userRole !== 'Student') {
        redirect('/');
    }

    const currentStudentId = parseInt(userIdCookie.value);

    return <FeedbackForm studentId={currentStudentId} />;
}
