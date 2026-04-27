'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function FeaturesPage() {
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
          <Link href="/features" className="text-upsa-gold font-bold">Features</Link>
          <Link href="/how-it-works" className="hover:text-upsa-gold transition-colors">How it Works</Link>
          <Link href="/auth/signin" className="bg-upsa-gold text-upsa-blue px-6 py-2 rounded-full font-bold hover:scale-105 transition-transform">Sign In</Link>
        </motion.div>
      </nav>

      <main className="flex-1 w-full max-w-7xl px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl font-extrabold mb-6">Core <span className="text-upsa-gold">Features</span></h1>
          <p className="text-xl text-blue-100/60 max-w-3xl mx-auto">
            Our platform is built with cutting-edge technology to ensure the integrity, 
            security, and accessibility of every student's vote.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="glass p-10 rounded-[2.5rem] border border-white/5 hover:bg-white/10 transition-all group">
            <div className="w-16 h-16 bg-upsa-gold/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <span className="text-2xl font-bold text-upsa-gold">01</span>
            </div>
            <h4 className="font-bold text-2xl mb-4">Domain Restricted</h4>
            <p className="text-blue-100/60 leading-relaxed text-lg">
              Only @upsamail.edu.gh accounts can access the platform, ensuring absolute security and preventing external interference.
            </p>
          </div>

          <div className="glass p-10 rounded-[2.5rem] border border-white/5 hover:bg-white/10 transition-all group">
            <div className="w-16 h-16 bg-upsa-gold/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <span className="text-2xl font-bold text-upsa-gold">02</span>
            </div>
            <h4 className="font-bold text-2xl mb-4">Anonymous Ballots</h4>
            <p className="text-blue-100/60 leading-relaxed text-lg">
              Your identity is cryptographically separated from your vote. Even system administrators cannot see who you voted for.
            </p>
          </div>

          <div className="glass p-10 rounded-[2.5rem] border border-white/5 hover:bg-white/10 transition-all group">
            <div className="w-16 h-16 bg-upsa-gold/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <span className="text-2xl font-bold text-upsa-gold">03</span>
            </div>
            <h4 className="font-bold text-2xl mb-4">Multi-Election Support</h4>
            <p className="text-blue-100/60 leading-relaxed text-lg">
              Vote for SRC, Departments, and Halls all in one convenient session. The platform automatically identifies your eligibility.
            </p>
          </div>

          <div className="glass p-10 rounded-[2.5rem] border border-white/5 hover:bg-white/10 transition-all group">
            <div className="w-16 h-16 bg-upsa-gold/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <span className="text-2xl font-bold text-upsa-gold">04</span>
            </div>
            <h4 className="font-bold text-2xl mb-4">Real-time Auditing</h4>
            <p className="text-blue-100/60 leading-relaxed text-lg">
              Every vote generates a cryptographic receipt that can be verified against the public ledger once results are published.
            </p>
          </div>

          <div className="glass p-10 rounded-[2.5rem] border border-white/5 hover:bg-white/10 transition-all group">
            <div className="w-16 h-16 bg-upsa-gold/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <span className="text-2xl font-bold text-upsa-gold">05</span>
            </div>
            <h4 className="font-bold text-2xl mb-4">High Availability</h4>
            <p className="text-blue-100/60 leading-relaxed text-lg">
              Built on a scalable cloud infrastructure to handle over 20,000 concurrent voters without slow-downs or crashes.
            </p>
          </div>

          <div className="glass p-10 rounded-[2.5rem] border border-white/5 hover:bg-white/10 transition-all group">
            <div className="w-16 h-16 bg-upsa-gold/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <span className="text-2xl font-bold text-upsa-gold">06</span>
            </div>
            <h4 className="font-bold text-2xl mb-4">Mobile Optimized</h4>
            <p className="text-blue-100/60 leading-relaxed text-lg">
              Vote from anywhere on any device. Our interface is fully responsive and optimized for low-bandwidth connections.
            </p>
          </div>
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
