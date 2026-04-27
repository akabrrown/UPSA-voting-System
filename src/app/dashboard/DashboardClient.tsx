'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Vote, Calendar, Clock, ChevronRight, BarChart3, UserCheck, Shield, LogOut, LayoutDashboard, History, HelpCircle } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { createClient } from '@/lib/supabase';
import { useRouter, usePathname } from 'next/navigation';

import Image from 'next/image';

interface Election {
  id: string;
  title: string;
  category: string;
  status: string;
  endTime: string;
  voted: boolean;
}

interface DashboardClientProps {
  profile: {
    full_name: string;
    index_number: string;
    department?: string;
    year_of_study?: number;
  };
  initialElections: Election[];
}

export default function DashboardClient({ profile, initialElections }: DashboardClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const supabase = createClient();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/auth/signin');
  };

  const navLinks = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Elections', href: '/elections', icon: Vote },
    { name: 'Results', href: '/results', icon: BarChart3 },
    { name: 'History', href: '/history', icon: History },
  ];

  const stats = [
    { 
      label: 'Active Elections', 
      value: initialElections.filter(e => e.status === 'active').length.toString(), 
      icon: Vote, 
      color: 'text-upsa-gold' 
    },
    { 
      label: 'Votes Cast', 
      value: initialElections.filter(e => e.voted).length.toString(), 
      icon: UserCheck, 
      color: 'text-green-400' 
    },
    { 
      label: 'Upcoming', 
      value: initialElections.filter(e => e.status === 'upcoming').length.toString(), 
      icon: Calendar, 
      color: 'text-blue-400' 
    },
  ];

  return (
    <div className="min-h-screen upsa-gradient text-white pb-20">
      {/* Premium Navbar */}
      <nav className="w-full border-b border-white/10 backdrop-blur-md sticky top-0 z-50 bg-upsa-blue/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3">
              <div className="bg-white p-1 rounded-xl shadow-lg w-10 h-10 flex items-center justify-center overflow-hidden">
                <Image src="/logo.png" alt="Logo" width={32} height={32} className="object-contain" />
              </div>
              <span className="font-bold tracking-tight text-xl hidden sm:inline-block uppercase">UPSA VOTE</span>
            </div>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm font-bold transition-all hover:bg-white/10",
                    pathname === link.href ? "text-upsa-gold bg-white/5" : "text-blue-100/60"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="hidden lg:block text-right">
              <p className="text-[10px] font-bold text-upsa-gold uppercase tracking-widest opacity-80">Student Portal</p>
              <p className="text-sm font-medium">{profile.full_name} • {profile.index_number}</p>
            </div>
            <div className="flex items-center space-x-3">
              <button className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/20 transition-all border-white/10">
                <HelpCircle className="w-4 h-4 text-white" />
              </button>
              <button 
                onClick={handleSignOut}
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/20 transition-all border-white/10 text-red-400"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 pt-12">
        {/* Welcome Header */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full glass mb-4">
            <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Secure Voting Online</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-2">Welcome, {profile.full_name.split(' ')[0]}!</h1>
          <p className="text-blue-100/60 text-lg">Your student democracy portal is active and secure.</p>
        </motion.header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-3xl border-white/5 flex items-center space-x-6 hover:bg-white/10 transition-all group"
            >
              <div className={cn("w-14 h-14 rounded-2xl glass-dark flex items-center justify-center group-hover:scale-110 transition-transform", stat.color)}>
                <stat.icon className="w-7 h-7" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-blue-100/40 uppercase tracking-widest mb-1">{stat.label}</p>
                <p className="text-3xl font-black">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Elections List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Eligible Elections</h2>
              <div className="h-px flex-1 mx-8 bg-white/10" />
            </div>

            {initialElections.length > 0 ? (
              initialElections.map((election, i) => (
                <motion.div 
                  key={election.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass p-8 rounded-3xl border-white/5 hover:border-upsa-gold/30 transition-all group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-upsa-gold/5 rounded-full blur-3xl -mr-16 -mt-16" />
                  
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                    <div className="flex items-start space-x-6">
                      <div className={cn(
                        "w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 glass-dark",
                        election.voted ? "text-green-400" : "text-upsa-gold"
                      )}>
                        {election.voted ? <Shield className="w-8 h-8" /> : <Vote className="w-8 h-8" />}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="px-2 py-0.5 rounded-md bg-white/10 text-[10px] font-bold uppercase tracking-wider">
                            {election.category}
                          </span>
                          {election.voted && (
                            <span className="px-2 py-0.5 rounded-md bg-green-400/20 text-green-400 text-[10px] font-bold uppercase tracking-wider border border-green-400/20">
                              Verified Vote
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl font-bold mb-3 group-hover:text-upsa-gold transition-colors leading-tight">
                          {election.title}
                        </h3>
                        <div className="flex items-center text-xs text-blue-100/40 space-x-6">
                          <span className="flex items-center">
                            <Clock className="w-3.5 h-3.5 mr-2" />
                            {new Date(election.endTime) > new Date() 
                              ? `Ends in ${Math.ceil((new Date(election.endTime).getTime() - new Date().getTime()) / (1000 * 60 * 60))}h`
                              : 'Closed'}
                          </span>
                          <span className="flex items-center">
                            <BarChart3 className="w-3.5 h-3.5 mr-2" />
                            Live Turnout
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <Link 
                      href={election.voted ? '#' : `/elections/${election.id}`}
                      className={cn(
                        "px-8 py-4 rounded-2xl font-black text-sm transition-all flex items-center justify-center shadow-2xl",
                        election.voted 
                          ? "bg-white/5 text-white/40 cursor-not-allowed border border-white/5" 
                          : "bg-upsa-gold text-upsa-blue hover:scale-105 active:scale-95 shadow-upsa-gold/20"
                      )}
                    >
                      {election.voted ? 'Receipt Issued' : 'Cast Your Vote'}
                      {!election.voted && <ChevronRight className="ml-2 w-5 h-5" />}
                    </Link>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="glass p-12 rounded-3xl border-white/5 text-center">
                <Calendar className="w-12 h-12 text-blue-100/20 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">No Active Elections</h3>
                <p className="text-blue-100/40">You are not currently eligible for any ongoing elections.</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-6">Voter Security</h2>
              <div className="glass-dark p-8 rounded-3xl border-white/10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-upsa-gold/10 rounded-full blur-2xl -mr-12 -mt-12 transition-all group-hover:scale-150" />
                <Shield className="text-upsa-gold w-10 h-10 mb-6" />
                <h3 className="text-lg font-bold mb-4">Cryptographic Anonymity</h3>
                <p className="text-sm text-blue-100/60 leading-relaxed mb-8">
                  Your identity is permanently decoupled from your ballot using SHA-256 hashing. Not even the Electoral Commission can see who you voted for.
                </p>
                <Link href="/privacy" className="inline-flex items-center text-xs font-bold text-upsa-gold uppercase tracking-widest hover:underline">
                  Transparency Report
                  <ChevronRight className="ml-1 w-3 h-3" />
                </Link>
              </div>
            </div>

            <div className="glass p-8 rounded-3xl border-white/5">
              <h3 className="text-lg font-bold mb-6">Electoral Support</h3>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl glass-dark flex items-center justify-center">
                    <Clock className="w-5 h-5 text-blue-100/40" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-blue-100/30 uppercase tracking-widest">Office Hours</p>
                    <p className="text-sm font-medium">8:00 AM - 5:00 PM</p>
                  </div>
                </div>
                <Link 
                  href="/support"
                  className="block w-full py-4 glass rounded-2xl font-bold text-sm text-center hover:bg-white/10 transition-all border-white/5"
                >
                  Contact EC Support
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

