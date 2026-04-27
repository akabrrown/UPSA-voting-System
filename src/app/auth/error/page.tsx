'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { AlertCircle, ChevronLeft, Mail } from 'lucide-react';
import Link from 'next/link';

function ErrorContent() {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');

  const errorDetails = {
    domain_restricted: {
      title: 'Restricted Domain',
      message: 'Access is strictly limited to @upsamail.edu.gh email addresses. Please use your official university email.',
      icon: <Mail className="text-red-500 w-12 h-12" />
    },
    default: {
      title: 'Authentication Error',
      message: 'Something went wrong during the sign-in process. Please try again or contact support.',
      icon: <AlertCircle className="text-red-500 w-12 h-12" />
    }
  };

  const activeError = errorDetails[error as keyof typeof errorDetails] || errorDetails.default;

  return (
    <div className="max-w-md w-full glass-dark p-8 rounded-3xl border border-white/5 text-center">
      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center">
          {activeError.icon}
        </div>
      </div>
      
      <h1 className="text-2xl font-bold mb-4">{activeError.title}</h1>
      <p className="text-blue-100/60 mb-8">{activeError.message}</p>
      
      <Link 
        href="/auth/signin" 
        className="inline-flex items-center text-upsa-gold hover:underline group"
      >
        <ChevronLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
        Back to Sign In
      </Link>
    </div>
  );
}

export default function AuthErrorPage() {
  return (
    <div className="min-h-screen bg-[#050A18] text-white flex items-center justify-center p-6">
      <Suspense fallback={<div className="text-blue-100/40">Loading...</div>}>
        <ErrorContent />
      </Suspense>
    </div>
  );
}
