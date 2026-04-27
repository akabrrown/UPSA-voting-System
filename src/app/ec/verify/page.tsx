'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, FileText, User, ShieldCheck, AlertCircle, ChevronRight, Eye } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface Candidate {
  id: string;
  name: string;
  index: string;
  position: string;
  manifesto: string;
  photo: string;
  status: string;
}

export default function CandidateVerification() {
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);


  const pendingCandidates = [
    {
      id: '1',
      name: 'Michael Kojo Owusu',
      index: 'UPSA/BA/21/0432',
      position: 'SRC President',
      manifesto: 'I aim to improve student welfare by introducing more digital learning tools and better transport...',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
      status: 'pending'
    },
    {
      id: '2',
      name: 'Sarah Mensah',
      index: 'UPSA/BIT/22/0891',
      position: 'General Secretary',
      manifesto: 'Transparency and accountability will be my hallmark. I will ensure all SRC minutes are published online...',
      photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
      status: 'pending'
    }
  ];

  return (
    <div className="min-h-screen bg-muted/20 pb-20">
      {/* Header */}
      <div className="bg-upsa-blue text-white px-8 py-10 flex justify-between items-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-upsa-gold/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div>
          <h1 className="text-3xl font-black mb-2 flex items-center">
            <ShieldCheck className="w-8 h-8 mr-3 text-upsa-gold" />
            Candidate Verification
          </h1>
          <p className="text-blue-100/60 font-medium">Review and approve applications for the upcoming elections.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 mt-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* List View */}
        <div className="lg:col-span-1 space-y-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold text-upsa-blue">Pending Applications ({pendingCandidates.length})</h2>
            <div className="bg-upsa-gold text-upsa-blue text-[10px] font-black px-2 py-0.5 rounded-full">ACTION REQUIRED</div>
          </div>
          
          {pendingCandidates.map((candidate) => (
            <motion.div 
              key={candidate.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => setSelectedCandidate(candidate)}
              className={cn(
                "p-6 rounded-3xl cursor-pointer transition-all border group relative overflow-hidden",
                selectedCandidate?.id === candidate.id 
                  ? "bg-white border-upsa-gold shadow-xl shadow-upsa-blue/5" 
                  : "bg-white border-border/50 hover:border-upsa-blue/30"
              )}
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-muted relative overflow-hidden">
                  <Image src={candidate.photo} alt={candidate.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-upsa-blue truncate">{candidate.name}</p>
                  <p className="text-xs text-muted-foreground">{candidate.position}</p>
                </div>
                <ChevronRight className={cn(
                  "w-5 h-5 transition-colors",
                  selectedCandidate?.id === candidate.id ? "text-upsa-gold" : "text-muted-foreground group-hover:text-upsa-blue"
                )} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detail View */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {selectedCandidate ? (
              <motion.div 
                key={selectedCandidate.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white rounded-[2.5rem] overflow-hidden border border-border/50 shadow-sm sticky top-24"
              >
                <div className="relative h-48 w-full bg-muted">
                  <Image src={selectedCandidate.photo} alt={selectedCandidate.name} fill className="object-cover opacity-20 blur-xl" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                </div>

                <div className="px-10 pb-10 -mt-24 relative z-10">
                  <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-10">
                    <div className="flex items-end space-x-6">
                      <div className="w-32 h-32 rounded-3xl border-4 border-white bg-white shadow-2xl relative overflow-hidden">
                        <Image src={selectedCandidate.photo} alt={selectedCandidate.name} fill className="object-cover" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-black text-upsa-blue">{selectedCandidate.name}</h2>
                        <p className="text-muted-foreground font-medium">{selectedCandidate.index}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button className="p-3 bg-muted rounded-2xl hover:bg-muted/70 transition-colors">
                        <Eye className="w-5 h-5 text-upsa-blue" />
                      </button>
                      <button className="p-3 bg-muted rounded-2xl hover:bg-muted/70 transition-colors">
                        <User className="w-5 h-5 text-upsa-blue" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-4">Application Details</h3>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center py-3 border-b">
                            <span className="text-sm font-medium text-muted-foreground">Running for</span>
                            <span className="text-sm font-bold text-upsa-blue">{selectedCandidate.position}</span>
                          </div>
                          <div className="flex justify-between items-center py-3 border-b">
                            <span className="text-sm font-medium text-muted-foreground">Academic Year</span>
                            <span className="text-sm font-bold text-upsa-blue">2023/2024</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-muted/30 rounded-3xl border border-border/50">
                        <div className="flex items-center space-x-3 mb-4">
                          <AlertCircle className="w-5 h-5 text-upsa-gold" />
                          <h4 className="font-bold text-sm text-upsa-blue">EC Verification Notes</h4>
                        </div>
                        <textarea 
                          placeholder="Add notes for rejection or specific instructions..."
                          className="w-full bg-white border border-border/50 rounded-2xl p-4 text-sm focus:outline-none focus:border-upsa-blue/30 transition-colors"
                          rows={3}
                        />
                      </div>
                    </div>

                    <div className="space-y-6">
                      <h3 className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-4 flex items-center">
                        <FileText className="w-4 h-4 mr-2" />
                        Manifesto Preview
                      </h3>
                      <div className="p-6 bg-muted/20 rounded-3xl text-sm leading-relaxed text-muted-foreground">
                        {selectedCandidate.manifesto}
                      </div>
                      
                      <div className="flex space-x-4">
                        <button className="flex-1 bg-green-500 text-white py-5 rounded-2xl font-bold hover:bg-green-600 transition-all flex items-center justify-center space-x-2 shadow-xl shadow-green-500/10">
                          <Check className="w-6 h-6" />
                          <span>Approve Candidate</span>
                        </button>
                        <button className="flex-1 bg-destructive/10 text-destructive py-5 rounded-2xl font-bold hover:bg-destructive/20 transition-all flex items-center justify-center space-x-2">
                          <X className="w-6 h-6" />
                          <span>Reject</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="h-[600px] bg-white rounded-[2.5rem] border border-dashed border-border/50 flex flex-col items-center justify-center text-center p-10">
                <div className="w-20 h-20 bg-muted/50 rounded-full flex items-center justify-center mb-6">
                  <User className="text-muted-foreground w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-upsa-blue mb-2">No Candidate Selected</h3>
                <p className="text-muted-foreground text-sm max-w-xs">Select a candidate from the left to review their application and manifesto.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
