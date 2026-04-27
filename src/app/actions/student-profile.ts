'use server';

import { z } from 'zod';
import { createServerSupabaseClient, createAdminClient } from '@/lib/supabase-server';
import { revalidatePath } from 'next/cache';

const profileSchema = z.object({
  index_number: z.string().min(1, "Index number is required"),
  department: z.string().min(1, "Department is required"),
  hall: z.string().min(1, "Hall of residence is required"),
  year_of_study: z.coerce.number().min(1).max(6),
});

export async function updateStudentProfile(formData: z.infer<typeof profileSchema>) {
  const validated = profileSchema.safeParse(formData);
  if (!validated.success) {
    return { success: false, error: validated.error.issues[0].message };
  }

  const supabase = createServerSupabaseClient();
  const adminAuthClient = createAdminClient();
  
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Not authenticated" };
  }

  // Update profile in students table using admin client to bypass RLS issues
  const { error } = await adminAuthClient
    .from('students')
    .upsert({
      id: user.id,
      full_name: user.user_metadata.full_name || user.email?.split('@')[0],
      email: user.email!,
      index_number: validated.data.index_number,
      department: validated.data.department,
      hall: validated.data.hall,
      year_of_study: validated.data.year_of_study,
      updated_at: new Date().toISOString(),
    });

  if (error) {
    console.error('Error updating profile:', error);
    return { success: false, error: error.message };
  }

  // Link existing eligibility records if any using admin client
  await adminAuthClient
    .from('eligible_voters')
    .update({ student_id: user.id })
    .eq('index_number', validated.data.index_number);

  revalidatePath('/dashboard');
  return { success: true };
}


export async function getStudentProfile() {
  const supabase = createServerSupabaseClient();
  const adminAuthClient = createAdminClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    console.log('No user found in auth session');
    return null;
  }

  // 1. Try to fetch existing profile
  const { data: profile } = await supabase
    .from('students')
    .select('*')
    .eq('id', user.id)
    .single();

  if (profile) {
    console.log('Existing profile found for user:', user.email);
    return profile;
  }

  // 2. If no profile, try to find in registry by email
  const userEmail = user.email;
  if (!userEmail) return null;

  console.log('Attempting registry lookup for:', userEmail);

  // Use the admin client to bypass RLS for reading the registry
  const { data: registryData, error: registryError } = await adminAuthClient
    .from('student_registry')
    .select('*')
    .ilike('email', userEmail)
    .single();


  if (registryError) {
    console.log('Registry lookup error or no record found:', registryError.message);
  }

  if (registryData) {
    console.log('Registry data found! Auto-creating profile for:', registryData.index_number);
    // 3. Auto-create profile from registry data using Admin Client
    const { data: newProfile, error: createError } = await adminAuthClient
      .from('students')
      .upsert({
        id: user.id,
        full_name: registryData.full_name,
        email: registryData.email,
        index_number: registryData.index_number,
        department: registryData.department,
        hall: registryData.hall,
        year_of_study: registryData.year_of_study,
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (!createError) {
      console.log('Profile auto-created successfully');
      // 4. Link existing eligibility records if any using Admin Client
      await adminAuthClient
        .from('eligible_voters')
        .update({ student_id: user.id })
        .eq('index_number', registryData.index_number);
        
      return newProfile;
    } else {
      console.error('Error auto-creating profile:', createError);
    }
  } else {
    console.log('No matching record found in student_registry for email:', userEmail);
  }

  return null;
}




export async function getEligibleElections() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  const { data: profile } = await supabase
    .from('students')
    .select('index_number')
    .eq('id', user.id)
    .single();

  if (!profile) return [];

  const { data, error } = await supabase
    .from('eligible_voters')
    .select(`
      has_voted,
      election:elections (
        id,
        title,
        category,
        status,
        end_time
      )
    `)
    .eq('index_number', profile.index_number);

  if (error) {
    console.error('Error fetching eligible elections:', error);
    return [];
  }

  const typedData = data as unknown as {
    has_voted: boolean;
    election: {
      id: string;
      title: string;
      category: string;
      status: string;
      end_time: string;
    } | {
      id: string;
      title: string;
      category: string;
      status: string;
      end_time: string;
    }[];
  }[];

  return typedData.map((item) => {
    const election = Array.isArray(item.election) ? item.election[0] : item.election;
    return {
      id: election?.id,
      title: election?.title,
      category: election?.category,
      status: election?.status,
      endTime: election?.end_time,
      voted: item.has_voted
    };
  });
}


