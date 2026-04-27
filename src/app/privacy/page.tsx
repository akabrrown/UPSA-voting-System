'use client';

import React from 'react';
import { Shield, Lock, EyeOff, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#001529] text-white p-8 md:p-24">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="inline-flex items-center text-upsa-gold hover:underline mb-12 group">
          <ChevronLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>
        
        <header className="mb-16">
          <div className="w-16 h-16 bg-upsa-gold/20 rounded-2xl flex items-center justify-center mb-6">
            <Shield className="text-upsa-gold w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6">Privacy Policy</h1>
          <p className="text-blue-100/60 text-lg">Your privacy is our priority. Learn how we protect your data during the UPSA elections.</p>
        </header>

        <div className="space-y-12 text-blue-100/80 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
              <Lock className="w-6 h-6 mr-3 text-upsa-gold" />
              Data Encryption
            </h2>
            <p>
              All votes cast on the platform are encrypted at rest and in transit. We use advanced cryptographic 
              algorithms to ensure that even system administrators cannot link a specific vote to a student&apos;s identity.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
              <EyeOff className="w-6 h-6 mr-3 text-upsa-gold" />
              Anonymization
            </h2>
            <p>
              Once you cast your ballot, your student ID is marked as &quot;voted&quot; in our eligibility registry, but your 
              actual choices are stored in a separate, anonymized table. There is no relational link between the two, 
              guaranteeing the secrecy of your vote.
            </p>
          </section>

          <section className="bg-white/5 p-8 rounded-3xl border border-white/10">
            <h3 className="font-bold text-white mb-4">Information We Collect</h3>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>Official UPSA Student Email (@upsamail.edu.gh)</li>
              <li>Department, Hall, and Year of Study</li>
              <li>Vote status (to prevent double-voting)</li>
            </ul>
          </section>

          <footer className="pt-20 border-t border-white/10 text-sm text-blue-100/40">
            Last updated: April 24, 2026. For more information, contact the UPSA Electoral Commission.
          </footer>
        </div>
      </div>
    </div>
  );
}
