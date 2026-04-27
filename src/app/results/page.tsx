'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Vote, Activity, Users, ShieldCheck, Clock } from 'lucide-react';

import Link from 'next/link';

export default function RealTimeResults() {
  const electionResults = [
    {
      title: 'SRC Presidential Results',
      totalVotes: 12450,
      candidates: [
        { name: 'Samuel Addo', percentage: 54, color: 'bg-upsa-blue', votes: 6723 },
        { name: 'Daniel Tetteh', percentage: 41, color: 'bg-upsa-gold', votes: 5104 },
        { name: 'Akua Mansa', percentage: 5, color: 'bg-muted', votes: 623 },
      ]
    },
    {
      title: 'General Secretary',
      totalVotes: 11890,
      candidates: [
        { name: 'Sarah Mensah', percentage: 72, color: 'bg-upsa-blue', votes: 8560 },
        { name: 'John Dumelo', percentage: 28, color: 'bg-upsa-gold', votes: 3330 },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-muted/30 pb-20">
      {/* Results Header */}
      <div className="bg-upsa-blue text-white pt-16 pb-32 px-6 relative overflow-hidden text-center">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-upsa-gold/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="inline-flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full mb-8 backdrop-blur-md border border-white/10">
            <Activity className="w-4 h-4 text-green-400 animate-pulse" />
            <span className="text-xs font-black uppercase tracking-[0.2em]">Live Results Tallying</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tighter">Election Dashboard</h1>
          <p className="text-blue-100/60 text-lg font-medium max-w-2xl mx-auto leading-relaxed">
            Real-time verification and visualization of the UPSA SRC General Elections.
            Every vote is cryptographically verified before display.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 -mt-16 relative z-20">
        {/* Overall Turnout Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { label: 'Total Ballots Cast', value: '18,432', icon: Vote, detail: '+2.1% from last hour' },
            { label: 'Verified Polling Stations', value: '24 / 24', icon: ShieldCheck, detail: '100% Operational' },
            { label: 'Est. Participation', value: '64.2%', icon: Users, detail: 'Target: 75%' },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-3xl p-8 shadow-xl shadow-upsa-blue/5 border border-border/50">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-muted/50 flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-upsa-blue" />
                </div>
                <Clock className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-1">{stat.label}</p>
              <h3 className="text-3xl font-black text-upsa-blue mb-2">{stat.value}</h3>
              <p className="text-[10px] font-bold text-green-600 uppercase">{stat.detail}</p>
            </div>
          ))}
        </div>

        {/* Results Charts */}
        <div className="space-y-8">
          {electionResults.map((result, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[2.5rem] p-10 shadow-xl shadow-upsa-blue/5 border border-border/50"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-4">
                <div>
                  <h2 className="text-2xl font-black text-upsa-blue">{result.title}</h2>
                  <p className="text-sm font-medium text-muted-foreground">Provisional results based on {result.totalVotes.toLocaleString()} votes</p>
                </div>
                <button className="text-xs font-black text-upsa-blue uppercase tracking-widest bg-muted/50 px-6 py-3 rounded-xl hover:bg-muted transition-colors">
                  Full Breakdown
                </button>
              </div>

              <div className="space-y-8">
                {result.candidates.map((candidate, idx) => (
                  <div key={idx} className="space-y-3">
                    <div className="flex justify-between items-end">
                      <div>
                        <span className="text-xs font-black text-muted-foreground uppercase tracking-widest block mb-1">Candidate</span>
                        <span className="text-lg font-bold text-upsa-blue">{candidate.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-black text-upsa-blue">{candidate.percentage}%</span>
                        <p className="text-[10px] font-bold text-muted-foreground">{candidate.votes.toLocaleString()} Votes</p>
                      </div>
                    </div>
                    
                    <div className="h-4 w-full bg-muted rounded-full overflow-hidden relative">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${candidate.percentage}%` }}
                        transition={{ duration: 1.5, delay: 0.5 + (idx * 0.2), ease: "easeOut" }}
                        className={`h-full ${candidate.color} rounded-full relative z-10`}
                      />
                      {/* Grid markers */}
                      <div className="absolute inset-0 flex justify-between px-1">
                        {[0, 25, 50, 75, 100].map(m => (
                          <div key={m} className="h-full w-px bg-black/5" />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Disclaimer */}
        <div className="mt-16 text-center space-y-4">
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            These results are provisional and represent the current tally from all verified polling stations. 
            Official declaration will be made by the Electoral Commission after final audit.
          </p>
          <div className="flex items-center justify-center space-x-6 text-xs font-bold text-upsa-blue uppercase tracking-widest">
            <Link href="/audit" className="hover:underline">Transparency Report</Link>
            <span className="text-muted-foreground">•</span>
            <Link href="/help" className="hover:underline">Contest Results</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
