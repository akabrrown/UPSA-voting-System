'use client';

import React from 'react';
import { HelpCircle, Mail, MessageSquare, ExternalLink, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-[#001529] text-white p-8 md:p-24">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="inline-flex items-center text-upsa-gold hover:underline mb-12 group">
          <ChevronLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>
        
        <header className="mb-16">
          <div className="w-16 h-16 bg-upsa-gold/20 rounded-2xl flex items-center justify-center mb-6">
            <HelpCircle className="text-upsa-gold w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6">Support Center</h1>
          <p className="text-blue-100/60 text-lg">Need help? We&apos;re here to ensure your voice is heard.</p>
        </header>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="glass p-8 rounded-3xl border border-white/10 hover:bg-white/5 transition-all">
            <Mail className="text-upsa-gold w-6 h-6 mb-4" />
            <h3 className="font-bold text-white mb-2">Email Support</h3>
            <p className="text-sm text-blue-100/60 mb-6">For technical issues or eligibility disputes.</p>
            <a href="mailto:support@upsavotes.edu.gh" className="text-upsa-gold font-bold text-sm flex items-center">
              support@upsavotes.edu.gh
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </div>

          <div className="glass p-8 rounded-3xl border border-white/10 hover:bg-white/5 transition-all">
            <MessageSquare className="text-upsa-gold w-6 h-6 mb-4" />
            <h3 className="font-bold text-white mb-2">Live Chat</h3>
            <p className="text-sm text-blue-100/60 mb-6">Available 8am - 5pm during election week.</p>
            <button className="text-upsa-gold font-bold text-sm flex items-center">
              Start a Conversation
              <ExternalLink className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>

        <div className="space-y-8">
          <h2 className="text-2xl font-bold text-white mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: 'My index number says ineligible?', a: 'Please contact your department head or the EC to verify your status in the registry.' },
              { q: 'Can I change my vote?', a: 'No. Once a ballot is cast and the cryptographic receipt is issued, it cannot be changed.' },
              { q: 'How do I know my vote was counted?', a: 'You can verify your receipt ID against the public audit trail once polls close.' },
            ].map((faq, i) => (
              <div key={i} className="p-6 bg-white/5 rounded-2xl border border-white/10">
                <h4 className="font-bold text-white mb-2">{faq.q}</h4>
                <p className="text-sm text-blue-100/60">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        <footer className="pt-20 border-t border-white/10 text-sm text-blue-100/40 text-center">
          © {new Date().getFullYear()} UPSA Electoral Commission Support.
        </footer>
      </div>
    </div>
  );
}
