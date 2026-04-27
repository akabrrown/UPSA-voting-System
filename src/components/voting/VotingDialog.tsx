'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, X, AlertTriangle, CheckCircle2, Loader2, Fingerprint } from 'lucide-react';
import Image from 'next/image';

interface VotingDialogProps {
  isOpen: boolean;
  onClose: () => void;
  candidateName: string;
  position: string;
}

export default function VotingDialog({ isOpen, onClose, candidateName, position }: VotingDialogProps) {
  const [step, setStep] = useState(1); // 1: Confirmation, 2: Processing, 3: Success

  const handleCastVote = async () => {
    setStep(2);
    // Simulate server processing and anonymization
    await new Promise(resolve => setTimeout(resolve, 3000));
    setStep(3);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-upsa-blue/80 backdrop-blur-sm"
        />

        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white rounded-[2.5rem] w-full max-w-lg overflow-hidden relative shadow-2xl"
        >
          {/* Header */}
          <div className="bg-upsa-blue p-8 text-white flex justify-between items-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-upsa-gold/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10 flex items-center space-x-3">
              <div className="bg-white p-1 rounded-xl w-10 h-10 flex items-center justify-center overflow-hidden">
                <Image src="/logo.png" alt="Logo" width={32} height={32} className="object-contain" />
              </div>
              <h2 className="text-xl font-bold">Cast Your Ballot</h2>
            </div>
            <button 
              onClick={onClose}
              className="relative z-10 p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-8">
            {step === 1 && (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                className="space-y-8"
              >
                <div className="text-center space-y-2">
                  <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Confirm Selection</p>
                  <h3 className="text-2xl font-black text-upsa-blue">{candidateName}</h3>
                  <p className="text-upsa-gold font-bold">for {position}</p>
                </div>

                <div className="bg-muted/50 rounded-3xl p-6 space-y-4">
                  <div className="flex items-start space-x-4">
                    <ShieldCheck className="text-upsa-blue w-6 h-6 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-sm text-upsa-blue">Immutable Record</h4>
                      <p className="text-xs text-muted-foreground">Once cast, your vote is recorded on a secure ledger and cannot be changed or deleted.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <AlertTriangle className="text-orange-500 w-6 h-6 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-sm text-orange-500">One-Time Action</h4>
                      <p className="text-xs text-muted-foreground">You can only vote once for this position. Ensure your selection is accurate.</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col space-y-3">
                  <button 
                    onClick={handleCastVote}
                    className="w-full bg-upsa-blue text-white py-5 rounded-2xl font-bold text-lg hover:bg-upsa-navy hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-upsa-blue/20"
                  >
                    Confirm & Cast Vote
                  </button>
                  <button 
                    onClick={onClose}
                    className="w-full py-4 text-muted-foreground font-bold hover:text-upsa-blue transition-colors"
                  >
                    Cancel Selection
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                className="py-12 text-center space-y-6"
              >
                <div className="relative inline-block">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="w-24 h-24 border-4 border-dashed border-upsa-gold rounded-full"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Fingerprint className="w-10 h-10 text-upsa-blue animate-pulse" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-upsa-blue mb-2">Anonymizing Ballot</h3>
                  <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                    Encrypting your choice and stripping identity tokens to ensure total secrecy.
                  </p>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <Loader2 className="w-4 h-4 animate-spin text-upsa-gold" />
                  <span className="text-xs font-bold text-upsa-gold uppercase tracking-widest">Processing...</span>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }}
                className="py-8 text-center space-y-8"
              >
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-12 h-12 text-green-600" />
                </div>
                <div>
                  <h3 className="text-3xl font-black text-upsa-blue mb-2">Vote Cast!</h3>
                  <p className="text-muted-foreground">Your contribution to UPSA democracy has been recorded securely.</p>
                </div>

                <div className="bg-green-50 border border-green-100 rounded-3xl p-6 text-left">
                  <p className="text-[10px] font-black text-green-600 uppercase tracking-widest mb-1">Receipt Number</p>
                  <code className="text-lg font-mono font-bold text-upsa-blue">UP-VOTE-7D2K-9X1L</code>
                </div>

                <button 
                  onClick={onClose}
                  className="w-full bg-upsa-blue text-white py-5 rounded-2xl font-bold hover:bg-upsa-navy transition-all shadow-xl shadow-upsa-blue/10"
                >
                  Return to Dashboard
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

