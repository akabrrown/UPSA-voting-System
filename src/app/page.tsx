'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function LandingPage() {
  return (
    <div className="min-h-screen upsa-gradient text-white flex flex-col items-center relative overflow-hidden">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("/background.jpg")' }}
      />
      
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
          <Link href="/features" className="hover:text-upsa-gold transition-colors">Features</Link>
          <Link href="/how-it-works" className="hover:text-upsa-gold transition-colors">How it Works</Link>
          <Link href="/auth/signin" className="bg-upsa-gold text-upsa-blue px-6 py-2 rounded-full font-bold hover:scale-105 transition-transform">Sign In</Link>
        </motion.div>
      </nav>

      {/* Hero Section - Reduced to Medium Size */}
      <main className="z-10 flex flex-col items-center justify-center px-6 text-center max-w-4xl py-20 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full glass mb-8 animate-float">
            <span className="bg-upsa-gold text-upsa-blue text-[10px] font-bold px-2 py-0.5 rounded-full mr-2 uppercase">Official</span>
            <span className="text-xs font-medium">University of Professional Studies, Accra</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            The Future of <span className="text-upsa-gold">Student Democracy</span> is Here
          </h1>
          
          <p className="text-lg md:text-xl text-blue-100/80 mb-10 max-w-2xl mx-auto">
            Experience a secure, transparent, and high-speed electoral platform designed exclusively for UPSA students. 
            Sign in with your @upsamail address to get started.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/auth/signin" className="w-full sm:w-auto px-8 py-4 bg-upsa-gold text-upsa-blue rounded-xl font-bold text-lg shadow-xl hover:shadow-upsa-gold/20 hover:scale-105 transition-all flex items-center justify-center group">
              Start Voting Now
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/features" className="w-full sm:w-auto px-8 py-4 glass rounded-xl font-bold text-lg hover:bg-white/10 transition-all">
              Learn More
            </Link>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="z-10 w-full max-w-7xl px-6 py-12 border-t border-white/10 mt-auto flex flex-col md:flex-row justify-between items-center text-sm text-blue-100/40">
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
