'use client';

import React from 'react';
import { Gavel, CheckCircle, AlertTriangle, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#001529] text-white p-8 md:p-24">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="inline-flex items-center text-upsa-gold hover:underline mb-12 group">
          <ChevronLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>
        
        <header className="mb-16">
          <div className="w-16 h-16 bg-upsa-gold/20 rounded-2xl flex items-center justify-center mb-6">
            <Gavel className="text-upsa-gold w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6">Terms of Service</h1>
          <p className="text-blue-100/60 text-lg">Guidelines for a fair and transparent electoral process at UPSA.</p>
        </header>

        <div className="space-y-12 text-blue-100/80 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
              <CheckCircle className="w-6 h-6 mr-3 text-upsa-gold" />
              Eligibility
            </h2>
            <p>
              To participate in any election, you must be a currently enrolled student at the University of Professional 
              Studies, Accra, with a valid @upsamail.edu.gh email address. Your eligibility is determined by the 
              official student registry provided by the University.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
              <AlertTriangle className="w-6 h-6 mr-3 text-upsa-gold" />
              Prohibited Conduct
            </h2>
            <p>
              Any attempt to interfere with the integrity of the voting process, including but not limited to 
              unauthorized access, social engineering, or automated voting attempts, will result in immediate 
              disqualification and disciplinary action by the University.
            </p>
          </section>

          <section className="bg-upsa-gold/10 p-8 rounded-3xl border border-upsa-gold/20">
            <h3 className="font-bold text-white mb-4">Core Agreement</h3>
            <p className="text-sm italic">
              &quot;By using this platform, I agree to cast my vote honestly and to maintain the secrecy of my own ballot 
              while respecting the democratic rights of others.&quot;
            </p>
          </section>

          <footer className="pt-20 border-t border-white/10 text-sm text-blue-100/40">
            Governed by the UPSA SRC Constitution and the laws of the Republic of Ghana.
          </footer>
        </div>
      </div>
    </div>
  );
}
