'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { UserGroupIcon, UserIcon, LockClosedIcon, ExclamationCircleIcon, SparklesIcon, AcademicCapIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import { login } from '@/app/action/auth';
import Image from 'next/image';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      suppressHydrationWarning
      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-200 flex justify-center items-center gap-2 group"
    >
      {pending ? (
        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      ) : (
        <>
            Access Portal
            <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </>
      )}
    </button>
  );
}

const initialState = {
  message: ''
};

export default function LoginPage() {
  const [state, formAction] = useActionState(login, initialState);

  return (
    <div className="min-h-screen w-full flex bg-[#F0F4F8] font-sans">
      
      {/* Left Decoration Panel - Modern Light */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-white p-20 flex-col justify-between border-r border-slate-200">
        <div className="relative z-10">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-indigo-50 rounded-full border border-indigo-100 mb-10">
                <SparklesIcon className="w-4 h-4 text-indigo-500" />
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Mentoring Excellence</span>
            </div>
            <h1 className="text-6xl font-black text-slate-900 leading-[1.1] mb-6">
                Redefining the<br />
                <span className="text-indigo-600">Student Journey.</span>
            </h1>
            <p className="text-xl text-slate-500 font-medium max-w-md leading-relaxed">
                A modern platform designed to bridge the gap between inspiration and achievement through structured mentoring.
            </p>
        </div>

        <div className="relative z-10">
            <div className="bg-white p-8 rounded-3xl shadow-2xl shadow-slate-200 border border-slate-100 max-w-sm">
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-100">
                        <AcademicCapIcon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-900">Academic Hub</h4>
                        <p className="text-xs text-slate-400">All resources in one place</p>
                    </div>
                </div>
                <div className="space-y-4">
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full w-2/3 bg-indigo-500 rounded-full" />
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full w-1/2 bg-indigo-300 rounded-full" />
                    </div>
                </div>
            </div>
        </div>

        {/* Dynamic Background Image */}
        <div className="absolute inset-0 z-0">
            <Image 
                src="/login_bg_light.png" 
                alt="Decoration" 
                fill 
                className="object-cover opacity-10"
            />
        </div>
      </div>

      {/* Right Login Sidebar */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white relative">
        
        {/* Mobile View Background */}
        <div className="absolute inset-0 z-0 lg:hidden">
            <Image src="/login_bg_light.png" alt="" fill className="object-cover opacity-5" />
        </div>

        <div className="w-full max-w-md relative z-10">
            <div className="mb-12 text-center lg:text-left">
                <div className="lg:hidden w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-indigo-100">
                    <AcademicCapIcon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-4xl font-black text-slate-900 mb-3">Welcome Back</h2>
                <p className="text-slate-500 font-medium">Please sign in to access your mentoring dashboard.</p>
            </div>

            <form action={formAction} className="space-y-6">

                {state?.message && (
                    <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-center gap-3 text-rose-600 text-sm font-bold animate-in slide-in-from-top-2 duration-300">
                        <ExclamationCircleIcon className="w-5 h-5 shrink-0" />
                        {state.message}
                    </div>
                )}

                <div className="space-y-2 group">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1 transition-colors group-focus-within:text-indigo-600">Identity</label>
                    <div className="relative">
                        <UserIcon className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 transition-colors group-focus-within:text-indigo-400" />
                        <input
                            name="email"
                            type="text"
                            placeholder="Email or Enrollment No"
                            required
                            suppressHydrationWarning
                            className="w-full bg-slate-50 border-2 border-transparent rounded-2xl pl-12 pr-6 py-4 text-slate-900 font-semibold placeholder-slate-300 focus:outline-none focus:border-indigo-100 focus:bg-white transition-all shadow-sm"
                        />
                    </div>
                </div>

                <div className="space-y-2 group">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1 transition-colors group-focus-within:text-indigo-600">Secure Access</label>
                    <div className="relative">
                        <LockClosedIcon className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 transition-colors group-focus-within:text-indigo-400" />
                        <input
                            name="password"
                            type="password"
                            placeholder="••••••••"
                            required
                            suppressHydrationWarning
                            className="w-full bg-slate-50 border-2 border-transparent rounded-2xl pl-12 pr-6 py-4 text-slate-900 font-semibold placeholder-slate-300 focus:outline-none focus:border-indigo-100 focus:bg-white transition-all shadow-sm"
                        />
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 cursor-pointer group">
                        <div className="w-5 h-5 bg-slate-50 border-2 border-slate-100 rounded-lg flex items-center justify-center transition-all group-has-[:checked]:bg-indigo-600 group-has-[:checked]:border-indigo-600">
                            <input type="checkbox" className="hidden" />
                            <div className="w-1.5 h-1.5 bg-white rounded-full scale-0 group-has-[:checked]:scale-100 transition-transform" />
                        </div>
                        <span className="text-sm font-bold text-slate-400 group-hover:text-slate-600 transition-colors">Keep me active</span>
                    </label>
                    <a href="#" className="text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors">Forgot Access?</a>
                </div>

                <div className="pt-4">
                    <SubmitButton />
                </div>
            </form>

            <div className="mt-12 text-center text-slate-300 text-xs font-bold uppercase tracking-widest">
                Protected by Institutional Security
            </div>
        </div>
      </div>

    </div>
  );
}