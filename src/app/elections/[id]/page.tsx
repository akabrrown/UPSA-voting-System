'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Vote, FileText, ExternalLink, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import VotingDialog from '@/components/voting/VotingDialog';

export default function ElectionDetailsPage() {

  const [selectedCandidate, setSelectedCandidate] = useState<{ name: string; position: string } | null>(null);

  const election = {
    title: 'SRC General Elections 2024',
    position: 'President & Vice President',
    candidates: [
      {
        id: 'c1',
        name: 'Samuel Addo & Grace Mensah',
        slogan: 'Leading with Integrity',
        photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
        manifesto: 'Our vision is to transform the student experience through digital innovation and transparent leadership...'
      },
      {
        id: 'c2',
        name: 'Daniel Tetteh & Akosua Serwaa',
        slogan: 'Voice of the Students',
        photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
        manifesto: 'We stand for equity, fairness, and a university that works for everyone. Our priority is student welfare...'
      }
    ]
  };

  return (
    <div className="min-h-screen bg-muted/30 pb-20">
      {/* Header */}
      <div className="bg-upsa-blue text-white pt-12 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-upsa-gold/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto">
          <Link href="/dashboard" className="inline-flex items-center text-sm font-bold text-blue-100/60 hover:text-upsa-gold mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="px-3 py-1 rounded-full bg-upsa-gold text-upsa-blue text-[10px] font-black uppercase tracking-widest mb-4 inline-block">
                SRC General Election
              </span>
              <h1 className="text-4xl md:text-5xl font-black mb-2">{election.title}</h1>
              <p className="text-blue-100/60 text-lg">Candidates for {election.position}</p>
            </div>
            <div className="flex items-center space-x-2 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 rounded-2xl">
              <ShieldCheck className="text-upsa-gold w-5 h-5" />
              <span className="text-sm font-medium">Verified Poll</span>
            </div>
          </div>
        </div>
      </div>

      {/* Candidates Grid */}
      <div className="max-w-7xl mx-auto px-6 -mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {election.candidates.map((candidate, i) => (
            <motion.div 
              key={candidate.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[2rem] overflow-hidden shadow-xl shadow-upsa-blue/5 border border-border/50 group"
            >
              <div className="relative h-64 w-full">
                <Image 
                  src={candidate.photo} 
                  alt={candidate.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-8">
                  <p className="text-upsa-gold font-black text-sm uppercase tracking-widest mb-1">{candidate.slogan}</p>
                  <h3 className="text-2xl font-bold text-white">{candidate.name}</h3>
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-center space-x-6 mb-8 text-sm text-muted-foreground border-b pb-6">
                  <button className="flex items-center hover:text-upsa-blue font-bold transition-colors">
                    <FileText className="w-4 h-4 mr-2" />
                    View Manifesto
                  </button>
                  <button className="flex items-center hover:text-upsa-blue font-bold transition-colors">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Campaign Poster
                  </button>
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed mb-8 line-clamp-3">
                  {candidate.manifesto}
                </p>

                <button 
                  onClick={() => setSelectedCandidate({ name: candidate.name, position: election.position })}
                  className="w-full bg-upsa-blue text-white py-4 rounded-2xl font-bold hover:bg-upsa-navy hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center group shadow-lg shadow-upsa-blue/10"
                >
                  <Vote className="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform" />
                  Select Candidate
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer Info */}
      <div className="max-w-7xl mx-auto px-6 mt-16 text-center">
        <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
          Please review the manifestos carefully before making your choice. 
          Your vote is final and cannot be changed once submitted.
        </p>
      </div>

      {/* Voting Dialog */}
      {selectedCandidate && (
        <VotingDialog 
          isOpen={!!selectedCandidate}
          onClose={() => setSelectedCandidate(null)}
          candidateName={selectedCandidate.name}
          position={selectedCandidate.position}
        />
      )}
    </div>
  );
}

