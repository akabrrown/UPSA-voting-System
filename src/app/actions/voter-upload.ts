'use server';

import { z } from 'zod';
import { createServerSupabaseClient } from '@/lib/supabase-server';


const voterSchema = z.object({

  index_number: z.string().min(1),
  category: z.enum(['SRC', 'DEPARTMENTAL', 'JCR']),
  department: z.string().optional(),
  jcr_hall: z.string().optional(),
  full_name: z.string().optional(),
});

export type VoterRow = z.infer<typeof voterSchema>;

const registrySchema = z.object({
  index_number: z.string().min(1),
  email: z.string().email(),
  full_name: z.string().min(1),
  department: z.string().optional(),
  hall: z.string().optional(),
  year_of_study: z.coerce.number().optional(),
});

export async function importStudentRegistry(students: z.infer<typeof registrySchema>[]) {
  const supabase = createServerSupabaseClient();
  
  // Validate and clean data
  const validStudents = students.map(s => {
    const result = registrySchema.safeParse(s);
    return result.success ? result.data : null;
  }).filter(Boolean);

  if (validStudents.length === 0) {
    return { success: false, error: 'No valid student data found' };
  }

  const { error } = await supabase
    .from('student_registry')
    .upsert(validStudents, { onConflict: 'index_number' });

  if (error) {
    console.error('Error importing registry:', error);
    return { success: false, error: error.message };
  }

  return { success: true, count: validStudents.length };
}

export async function uploadVoters(electionId: string, voters: VoterRow[]) {
  const supabase = createServerSupabaseClient();
  
  // Validation logic
  const validVoters = voters.map(v => {
    const result = voterSchema.safeParse(v);
    if (!result.success) return null;
    
    if (v.category === 'DEPARTMENTAL' && !v.department) return null;
    if (v.category === 'JCR' && !v.jcr_hall) return null;
    
    return {
      election_id: electionId,
      index_number: v.index_number,
    };
  }).filter(Boolean);


  if (validVoters.length === 0) {
    return { success: false, error: 'No valid voters found in file' };
  }

  const { error } = await supabase
    .from('eligible_voters')
    .upsert(validVoters, { onConflict: 'election_id,index_number' });

  if (error) {
    console.error('Error uploading voters:', error);
    return { success: false, error: error.message };
  }
  
  return { 
    success: true, 
    count: validVoters.length,
    skipped: voters.length - validVoters.length 
  };
}

