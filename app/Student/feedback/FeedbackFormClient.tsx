'use client';

import { useActionState, useState } from 'react';
import { StarIcon } from "@heroicons/react/24/solid";
import { StarIcon as StarIconOutline } from "@heroicons/react/24/outline";
import { submitFeedback } from '@/app/action/feedback';
import { useFormStatus } from 'react-dom';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <button
            disabled={pending}
            className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold shadow-lg shadow-slate-200 hover:bg-slate-800 transition-colors disabled:opacity-50"
        >
            {pending ? 'Submitting...' : 'Submit Feedback'}
        </button>
    );
}

export default function FeedbackForm({ studentId }: { studentId: number }) {
    // Correct usage of useActionState: the hook is likely 'useFormState' in react-dom depending on version, 
    // but in Next.js 14+ / React Canary it is useActionState. 
    // If we had issues earlier, we switched to useFormState from react-dom. 
    // Let's use useFormState to be safe based on previous turn.
    // Wait, in previous turn I fixed it by checking versions.
    // I used `useActionState` in the "Fixing Type Error" step (192). So `useActionState` works?
    // Actually, step 177 showed Next 16.0.10, React 19.2.1. `useActionState` IS the new hook.
    // So `useActionState` is correct.

    // eslint-disable-next-line
    const [state, formAction] = useActionState(submitFeedback, null);
    const [rating, setRating] = useState(0);

    if (state?.success) {
        return (
            <div className="p-8 bg-[#F8F9FB] min-h-screen flex items-center justify-center font-sans">
                <div className="w-full max-w-lg bg-white p-12 rounded-[32px] shadow-xl text-center">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                        <StarIcon className="w-10 h-10" />
                    </div>
                    <h2 className="text-2xl font-black text-slate-900 mb-2">Thank You!</h2>
                    <p className="text-slate-500">Your feedback has been recorded safely.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="p-8 bg-[#F8F9FB] min-h-screen flex items-center justify-center font-sans">

            <div className="w-full max-w-lg bg-white p-8 rounded-[32px] shadow-xl border border-slate-50 text-center">

                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6 text-yellow-500 animate-bounce cursor-pointer">
                    <StarIcon className="w-8 h-8" />
                </div>

                <h1 className="text-2xl font-black text-slate-900 tracking-tight mb-2">Rate Your Mentoring</h1>
                <p className="text-slate-500 text-sm font-medium mb-8">How was your experience this semester?</p>

                <form action={formAction}>
                    <input type="hidden" name="studentId" value={studentId} />
                    <input type="hidden" name="rating" value={rating} />

                    <div className="flex justify-center gap-2 mb-8">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                type="button"
                                key={star}
                                onClick={() => setRating(star)}
                                className="transition-transform hover:scale-110 active:scale-95"
                            >
                                {star <= rating ? (
                                    <StarIcon className="w-10 h-10 text-yellow-400" />
                                ) : (
                                    <StarIconOutline className="w-10 h-10 text-slate-300" />
                                )}
                            </button>
                        ))}
                    </div>

                    <div className="text-left space-y-4 mb-8">
                        <div>
                            <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Comments</label>
                            <textarea
                                name="comments"
                                rows={4}
                                placeholder="Tell us what went well and what could be improved..."
                                className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-yellow-200"
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <input type="checkbox" name="isAnonymous" className="rounded text-indigo-600 focus:ring-indigo-500" />
                            <span className="text-xs font-bold text-slate-500">Submit anonymously</span>
                        </div>
                        {state?.message && (
                            <p className="text-red-500 text-xs font-bold text-center">{state.message}</p>
                        )}
                    </div>

                    <SubmitButton />
                </form>
            </div>

        </div>
    );
}
