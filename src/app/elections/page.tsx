import React from 'react';
import { getStudentProfile, getEligibleElections } from '@/app/actions/student-profile';
import { redirect } from 'next/navigation';
import DashboardClient from '../dashboard/DashboardClient';
import { createServerSupabaseClient } from '@/lib/supabase-server';

export default async function ElectionsPage() {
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

  // We can reuse the DashboardClient for now, as it shows the elections list nicely
  // In a full implementation, we might want a dedicated ElectionsClient component
  // that filters to only show 'active' and 'upcoming' elections.
  return <DashboardClient profile={profile} initialElections={elections} />;
}
