import React from 'react';
import { getStudentProfile, getEligibleElections } from '@/app/actions/student-profile';
import { redirect } from 'next/navigation';
import DashboardClient from '../dashboard/DashboardClient';
import { createServerSupabaseClient } from '@/lib/supabase-server';

export default async function HistoryPage() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth/signin');
  }

  const [profile, elections] = await Promise.all([
    getStudentProfile(),
    getEligibleElections()
  ]);

  if (!profile) {
    redirect('/onboarding');
  }

  // Filter for only elections the user has voted in
  const votingHistory = elections.filter((e) => e.voted);

  return <DashboardClient profile={profile} initialElections={votingHistory} />;
}
