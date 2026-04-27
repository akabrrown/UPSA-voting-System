'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Users, Vote, Activity, ShieldCheck, ChevronRight, BarChart3, Settings } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

import Image from 'next/image';

export default function ECDashboard() {
  const stats = [
    { label: 'Active Elections', value: '2', icon: Activity, color: 'text-green-500' },
    { label: 'Total Voters', value: '18,432', icon: Users, color: 'text-upsa-blue' },
    { label: 'Verified Candidates', value: '45', icon: ShieldCheck, color: 'text-upsa-gold' },
  ];

  const recentElections = [
    { id: '1', title: 'SRC General Elections', status: 'In Progress', turnout: '62%', candidates: 12 },
    { id: '2', title: 'JCR - Ampomah Hall', status: 'Draft', turnout: '0%', candidates: 4 },
    { id: '3', title: 'Dept of IT Executives', status: 'Completed', turnout: '88%', candidates: 8 },
  ];

  return (
    <div className="min-h-screen bg-muted/20">
      {/* EC Header */}
      <nav className="bg-white border-b px-8 py-4 flex justify-between items-center sticky top-0 z-40">
        <div className="flex items-center space-x-3">
          <div className="bg-white p-1 rounded-xl w-10 h-10 flex items-center justify-center overflow-hidden shadow-sm border border-border/50">
            <Image src="/logo.png" alt="Logo" width={32} height={32} className="object-contain" />
          </div>
          <span className="font-black text-upsa-blue tracking-tight">EC CONTROL CENTER</span>
        </div>
        <div className="flex items-center space-x-6">
          <div className="hidden md:block text-right">
            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">EC Officer</p>
            <p className="text-sm font-bold text-upsa-blue">Hon. Electoral Commissioner</p>
          </div>
          <button className="p-2 hover:bg-muted rounded-full transition-colors">
            <Settings className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black text-upsa-blue mb-2">Electoral Overview</h1>
            <p className="text-muted-foreground font-medium">Manage and monitor the UPSA electoral process.</p>
          </div>
          <button className="bg-upsa-blue text-white px-8 py-4 rounded-2xl font-bold flex items-center space-x-3 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-upsa-blue/20">
            <Plus className="w-5 h-5" />
            <span>Create New Election</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[2rem] p-8 shadow-sm border border-border/50"
            >
              <div className="flex items-center justify-between mb-6">
                <div className={cn("p-4 rounded-2xl bg-muted/50", stat.color)}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="flex items-center space-x-1 text-green-500 text-xs font-bold">
                  <Activity className="w-3 h-3" />
                  <span>LIVE</span>
                </div>
              </div>
              <p className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-4xl font-black text-upsa-blue">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Active Elections Management */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-black text-upsa-blue flex items-center">
              <Vote className="w-6 h-6 mr-3 text-upsa-gold" />
              Manage Elections
            </h2>
            
            <div className="bg-white rounded-[2.5rem] overflow-hidden border border-border/50 shadow-sm">
              <table className="w-full text-left">
                <thead className="bg-muted/30">
                  <tr>
                    <th className="px-8 py-6 text-[10px] font-black text-muted-foreground uppercase tracking-widest">Election Name</th>
                    <th className="px-8 py-6 text-[10px] font-black text-muted-foreground uppercase tracking-widest">Status</th>
                    <th className="px-8 py-6 text-[10px] font-black text-muted-foreground uppercase tracking-widest">Turnout</th>
                    <th className="px-8 py-6 text-[10px] font-black text-muted-foreground uppercase tracking-widest">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {recentElections.map((election) => (
                    <tr key={election.id} className="hover:bg-muted/10 transition-colors group">
                      <td className="px-8 py-6">
                        <p className="font-bold text-upsa-blue">{election.title}</p>
                        <p className="text-xs text-muted-foreground">{election.candidates} Candidates Registered</p>
                      </td>
                      <td className="px-8 py-6">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter",
                          election.status === 'In Progress' ? "bg-green-100 text-green-700" :
                          election.status === 'Draft' ? "bg-gray-100 text-gray-600" :
                          "bg-blue-100 text-blue-700"
                        )}>
                          {election.status}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center space-x-2">
                          <div className="flex-1 h-1.5 w-16 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-upsa-blue rounded-full" style={{ width: election.turnout }} />
                          </div>
                          <span className="text-xs font-bold text-upsa-blue">{election.turnout}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <Link href={`/ec/elections/${election.id}`} className="p-2 hover:bg-muted rounded-xl inline-block transition-colors">
                          <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-upsa-blue transition-colors" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="p-6 bg-muted/10 border-t text-center">
                <button className="text-xs font-black text-upsa-blue uppercase tracking-widest hover:underline">
                  View All Archvied Elections
                </button>
              </div>
            </div>
          </div>

          {/* Quick Actions & Notifications */}
          <div className="space-y-8">
            <h2 className="text-2xl font-black text-upsa-blue">Quick Actions</h2>
            
            <div className="bg-upsa-blue rounded-[2rem] p-8 text-white shadow-xl shadow-upsa-blue/20">
              <div className="bg-white/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                <BarChart3 className="text-upsa-gold w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">Real-time Analytics</h3>
              <p className="text-blue-100/60 text-sm mb-6">Monitor live turnout and voter demographics across all active polling stations.</p>
              <button className="w-full py-4 bg-upsa-gold text-upsa-blue rounded-xl font-bold text-sm hover:scale-105 transition-all">
                Launch Monitoring Panel
              </button>
            </div>

            <div className="bg-white rounded-[2rem] p-8 border border-border/50 shadow-sm">
              <h3 className="font-bold text-upsa-blue mb-4">Pending Approvals</h3>
              <div className="space-y-4">
                {[1, 2].map((_, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl border border-border/50">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-muted" />
                      <div>
                        <p className="text-xs font-bold text-upsa-blue">Candidate App: #0293</p>
                        <p className="text-[10px] text-muted-foreground">General Secretary SRC</p>
                      </div>
                    </div>
                    <button className="text-upsa-blue hover:text-upsa-gold">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 py-3 text-xs font-black text-upsa-blue uppercase tracking-widest hover:underline">
                View All Verification Requests
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
