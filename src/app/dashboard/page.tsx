import React from 'react';
import { getStudentProfile, getEligibleElections } from '@/app/actions/student-profile';
import { redirect } from 'next/navigation';
import DashboardClient from './DashboardClient';
import { createServerSupabaseClient } from '@/lib/supabase-server';


export default async function DashboardPage() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth/signin');
  }

  const [profile, elections] = await Promise.all([
    getStudentProfile(),
    getEligibleElections()
  ]);

  // If student is logged in but has no profile, send them to onboarding
  if (!profile) {
    redirect('/onboarding');
  }

  return <DashboardClient profile={profile} initialElections={elections} />;
}


