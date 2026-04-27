'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Vote, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import { createClient } from '@/lib/supabase';

export default function SignInPage() {
  const supabase = createClient();

  const handleGoogleSignIn = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          queryParams: {
            hd: 'upsamail.edu.gh',
            prompt: 'select_account'
          }
        }
      });

      if (error) throw error;
    } catch (error) {
      console.error('Error signing in:', error);
      alert('Failed to initialize sign-in. Please try again.');
    }
  };

  return (
    <div className="min-h-screen upsa-gradient flex items-center justify-center p-6">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-upsa-gold/5 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md glass-dark rounded-3xl p-8 md:p-12 relative z-10 border-white/5"
      >
        <div className="flex flex-col items-center text-center mb-10">
          <motion.div 
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-2xl overflow-hidden p-2"
          >
            <Image src="/logo.png" alt="Logo" width={64} height={64} className="object-contain" />
          </motion.div>
          
          <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Welcome Back</h2>
          <p className="text-blue-100/60 text-sm">UPSA Electronic Voting Platform</p>
        </div>

        <div className="space-y-6">
          <button
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center space-x-4 bg-white text-black py-4 px-6 rounded-2xl font-bold hover:bg-gray-100 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl"
          >
            <Image 
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" 
              alt="Google Logo" 
              width={24} 
              height={24} 
            />
            <span>Sign in with Google</span>
          </button>

          <div className="flex items-center space-x-2 text-xs text-blue-100/40 justify-center">
            <ShieldCheck className="w-4 h-4" />
            <span>Strictly restricted to @upsamail.edu.gh domains</span>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-xs text-blue-100/30 leading-relaxed">
            By signing in, you agree to the UPSA Electoral Commission&apos;s 
            Terms of Conduct and Data Privacy Policies.
          </p>

        </div>
      </motion.div>
    </div>
  );
}
