'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen upsa-gradient text-white flex flex-col items-center">
      {/* Navbar */}
      <nav className="w-full max-w-7xl px-6 py-6 flex justify-between items-center z-50">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-2"
        >
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center overflow-hidden p-1">
            <Image src="/logo.png" alt="UPSA Logo" width={40} height={40} className="object-contain" />
          </div>
          <span className="text-xl font-bold tracking-tight">UPSA E-VOTING</span>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden md:flex space-x-8 text-sm font-medium items-center"
        >
          <Link href="/" className="hover:text-upsa-gold transition-colors">Home</Link>
          <Link href="/features" className="hover:text-upsa-gold transition-colors">Features</Link>
          <Link href="/how-it-works" className="text-upsa-gold font-bold">How it Works</Link>
          <Link href="/auth/signin" className="bg-upsa-gold text-upsa-blue px-6 py-2 rounded-full font-bold hover:scale-105 transition-transform">Sign In</Link>
        </motion.div>
      </nav>

      <main className="flex-1 w-full max-w-7xl px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl font-extrabold mb-6">How It <span className="text-upsa-gold">Works</span></h1>
          <p className="text-xl text-blue-100/60 max-w-3xl mx-auto">
            Participating in UPSA's digital democracy is simple, secure, and fast. 
            Follow these four easy steps to make your voice heard.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-12">
          {[
            { 
              step: '01', 
              title: 'Secure Sign In', 
              desc: 'Use your official UPSA student email (@upsamail.edu.gh) to log in via Google OAuth. This ensures only registered students can access the ballot.',
              tip: 'Make sure you are logged into your UPSA email in your browser before starting.'
            },
            { 
              step: '02', 
              title: 'Profile Verification', 
              desc: 'The system automatically confirms your department, level, and hall of residence from the official student registry to present you with the correct elections.',
              tip: 'If your details are incorrect, please contact the Electoral Commission support team.'
            },
            { 
              step: '03', 
              title: 'Cast Your Ballot', 
              desc: 'Browse through candidates for SRC, Departmental, and Hall positions. Make your selections and review them before final submission.',
              tip: 'You can only vote once per position. Once submitted, your choice is final.'
            },
            { 
              step: '04', 
              title: 'Get Your Receipt', 
              desc: 'After voting, you will receive a unique cryptographic receipt. This receipt proves your vote was counted without revealing who you voted for.',
              tip: 'Keep this receipt! You can use it to verify that your vote was included in the final tally.'
            },
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col md:flex-row items-start space-y-6 md:space-y-0 md:space-x-10 p-10 glass rounded-[3rem] border border-white/5 hover:bg-white/5 transition-colors relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-upsa-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              
              <div className="flex-shrink-0">
                <span className="text-7xl font-black text-upsa-gold/20 leading-none">{item.step}</span>
              </div>
              
              <div className="flex-1 space-y-4">
                <h4 className="font-bold text-3xl text-upsa-gold">{item.title}</h4>
                <p className="text-blue-100/70 text-lg leading-relaxed">{item.desc}</p>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                  <p className="text-sm font-medium text-blue-100/40">
                    <span className="text-upsa-gold font-bold mr-2">PRO TIP:</span>
                    {item.tip}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Link href="/auth/signin" className="inline-flex items-center px-12 py-5 bg-upsa-gold text-upsa-blue rounded-2xl font-bold text-xl shadow-2xl hover:scale-105 transition-all">
            Ready to Vote? Sign In Now
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-7xl px-6 py-12 border-t border-white/10 mt-32 flex flex-col md:flex-row justify-between items-center text-sm text-blue-100/40">
        <div className="mb-4 md:mb-0">
          © {new Date().getFullYear()} UPSA Electoral Commission. All Rights Reserved.
        </div>
        <div className="flex space-x-6">
          <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          <Link href="/support" className="hover:text-white transition-colors">Support</Link>
        </div>
      </footer>
    </div>
  );
}
