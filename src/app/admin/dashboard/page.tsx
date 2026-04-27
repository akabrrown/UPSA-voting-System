'use client';

import React from 'react';
import { Settings, Shield, UserCog, History, Database, Server, AlertTriangle, ChevronRight, Search } from 'lucide-react';

import { cn } from '@/lib/utils';

export default function AdminDashboard() {
  const auditLogs = [
    { id: '1', user: 'ec_admin_1', action: 'Approved Candidate', target: 'Michael Kojo Owusu', time: '2 mins ago', severity: 'low' },
    { id: '2', user: 'system', action: 'Bulk Upload Voters', target: 'SRC Elections List', time: '15 mins ago', severity: 'medium' },
    { id: '3', user: 'super_admin', action: 'Modified System Settings', target: 'Rate Limiter Config', time: '1 hour ago', severity: 'high' },
  ];

  return (
    <div className="min-h-screen bg-[#050A18] text-white selection:bg-upsa-gold/30">
      {/* Sidebar Placeholder / Nav */}
      <nav className="border-b border-white/5 bg-white/5 backdrop-blur-xl px-8 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="bg-upsa-gold p-1.5 rounded-lg">
            <Shield className="text-upsa-blue w-5 h-5" />
          </div>
          <span className="font-bold tracking-tight uppercase text-xs">Admin System <span className="text-upsa-gold text-[10px]">v1.0.4-stable</span></span>
        </div>
        <div className="flex items-center space-x-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input 
              placeholder="Search audit logs..." 
              className="bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-upsa-gold/50 transition-all w-64"
            />
          </div>
          <div className="w-8 h-8 rounded-full bg-upsa-gold/20 border border-upsa-gold/30 flex items-center justify-center">
            <UserCog className="text-upsa-gold w-4 h-4" />
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <h1 className="text-5xl font-black mb-4 tracking-tighter">System Administration</h1>
            <p className="text-white/40 font-medium max-w-xl text-lg">Platform-wide control center for user management, security auditing, and infrastructure monitoring.</p>
          </div>
          <div className="flex space-x-4">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-center space-x-4">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <div>
                <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">PostgreSQL</p>
                <p className="text-sm font-bold">Operational</p>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-center space-x-4">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <div>
                <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Redis Cache</p>
                <p className="text-sm font-bold">4.2ms Latency</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Quick Stats */}
          <div className="lg:col-span-1 space-y-4">
            <h2 className="text-xs font-black text-white/30 uppercase tracking-[0.2em] mb-6">System Nodes</h2>
            {[
              { label: 'Total Users', value: '24,501', icon: UserCog, color: 'text-blue-400' },
              { label: 'API Requests', value: '1.2M', icon: Server, color: 'text-purple-400' },
              { label: 'Auth Success', value: '99.8%', icon: Shield, color: 'text-green-400' },
              { label: 'Disk Usage', value: '12%', icon: Database, color: 'text-orange-400' },
            ].map((stat, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors group cursor-pointer">
                <div className="flex items-center justify-between">
                  <div className={cn("p-2 rounded-lg bg-white/5", stat.color)}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/10 group-hover:text-white/40 transition-colors" />
                </div>
                <p className="mt-4 text-[10px] font-black text-white/30 uppercase tracking-widest">{stat.label}</p>
                <p className="text-2xl font-black">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Audit Logs */}
          <div className="lg:col-span-3 space-y-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-black flex items-center">
                <History className="w-6 h-6 mr-3 text-upsa-gold" />
                Security Audit Logs
              </h2>
              <button className="text-xs font-bold text-upsa-gold hover:underline">Download Report (CSV)</button>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden backdrop-blur-md">
              <div className="p-8 space-y-2">
                {auditLogs.map((log) => (
                  <div key={log.id} className="flex items-center justify-between p-6 rounded-[1.5rem] hover:bg-white/5 transition-all group border border-transparent hover:border-white/5">
                    <div className="flex items-center space-x-6">
                      <div className={cn(
                        "w-10 h-10 rounded-2xl flex items-center justify-center",
                        log.severity === 'high' ? "bg-red-500/20 text-red-400" :
                        log.severity === 'medium' ? "bg-orange-500/20 text-orange-400" :
                        "bg-green-500/20 text-green-400"
                      )}>
                        {log.severity === 'high' ? <AlertTriangle className="w-5 h-5" /> : <Settings className="w-5 h-5" />}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-bold">{log.action}</span>
                          <span className="text-white/20">•</span>
                          <span className="text-xs text-white/40">by {log.user}</span>
                        </div>
                        <p className="text-xs text-white/40 mt-1">Target: <span className="text-white/60">{log.target}</span></p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-white/60">{log.time}</p>
                      <button className="text-[10px] font-black text-upsa-gold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity mt-1">Details</button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-6 bg-white/5 border-t border-white/5 text-center">
                <button className="text-xs font-black text-white/30 uppercase tracking-widest hover:text-white transition-colors">
                  Load Older Activity
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
