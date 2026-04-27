'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { School, Building, Hash, Calendar, Loader2, CheckCircle2 } from 'lucide-react';

import { cn } from '@/lib/utils';
import { updateStudentProfile } from '@/app/actions/student-profile';
import { useRouter } from 'next/navigation';

const profileSchema = z.object({
  index_number: z.string().min(1, "Index number is required").regex(/^UPSA\//i, "Must be a valid UPSA index number"),
  department: z.string().min(1, "Department is required"),
  hall: z.string().min(1, "Hall of residence is required"),
  year_of_study: z.string().min(1, "Year of study is required"),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

const departments = [
  "Department of Accounting",
  "Department of Banking and Finance",
  "Department of Marketing",
  "Department of Information Technology",
  "Department of Communications",
  "Faculty of Law"
];

const halls = [
  "Adofo Hall",
  "Opoku Ampomah Hall",
  "Yaba Hall",
  "Liberty Hall"
];

export default function OnboardingPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const router = useRouter();

  const { register, handleSubmit, formState: { errors } } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      index_number: 'UPSA/',
    }
  });

  const onSubmit = async (data: ProfileFormValues) => {
    setIsSubmitting(true);
    try {
      const result = await updateStudentProfile({
        ...data,
        year_of_study: parseInt(data.year_of_study)
      });
      if (result.success) {
        setIsSuccess(true);
        setTimeout(() => router.push('/dashboard'), 2000);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen upsa-gradient flex items-center justify-center p-6">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-upsa-gold/5 rounded-full blur-[100px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl glass-dark rounded-3xl p-8 md:p-12 shadow-2xl relative z-10"
      >
        {!isSuccess ? (
          <>
            <div className="mb-10">
              <h1 className="text-3xl font-bold text-white mb-2">Complete Your Profile</h1>
              <p className="text-blue-100/60 text-sm">Please provide your official university details to verify your voting eligibility.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Index Number */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-blue-100/40 uppercase tracking-widest ml-1">Index Number</label>
                  <div className="relative">
                    <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-100/30" />
                    <input 
                      {...register('index_number')}
                      className={cn(
                        "w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-upsa-gold/50 transition-colors",
                        errors.index_number && "border-destructive/50"
                      )}
                      placeholder="UPSA/BA/21/0000"
                    />
                  </div>
                  {errors.index_number && <p className="text-destructive text-xs ml-1">{errors.index_number.message}</p>}
                </div>

                {/* Year of Study */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-blue-100/40 uppercase tracking-widest ml-1">Year of Study</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-100/30" />
                    <select 
                      {...register('year_of_study')}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-upsa-gold/50 transition-colors appearance-none"
                    >
                      <option value="" className="bg-upsa-navy text-white">Select Year</option>
                      {[1, 2, 3, 4].map(y => (
                        <option key={y} value={y} className="bg-upsa-navy text-white">Level {y}00</option>
                      ))}
                    </select>
                  </div>
                  {errors.year_of_study && <p className="text-destructive text-xs ml-1">{errors.year_of_study.message}</p>}
                </div>
              </div>

              {/* Department */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-blue-100/40 uppercase tracking-widest ml-1">Department</label>
                <div className="relative">
                  <School className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-100/30" />
                  <select 
                    {...register('department')}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-upsa-gold/50 transition-colors appearance-none"
                  >
                    <option value="" className="bg-upsa-navy text-white">Select Department</option>
                    {departments.map(d => (
                      <option key={d} value={d} className="bg-upsa-navy text-white">{d}</option>
                    ))}
                  </select>
                </div>
                {errors.department && <p className="text-destructive text-xs ml-1">{errors.department.message}</p>}
              </div>

              {/* Hall of Residence */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-blue-100/40 uppercase tracking-widest ml-1">Hall of Residence</label>
                <div className="relative">
                  <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-100/30" />
                  <select 
                    {...register('hall')}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-upsa-gold/50 transition-colors appearance-none"
                  >
                    <option value="" className="bg-upsa-navy text-white">Select Hall</option>
                    {halls.map(h => (
                      <option key={h} value={h} className="bg-upsa-navy text-white">{h}</option>
                    ))}
                  </select>
                </div>
                {errors.hall && <p className="text-destructive text-xs ml-1">{errors.hall.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-upsa-gold text-upsa-blue py-4 rounded-2xl font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-upsa-gold/10 disabled:opacity-50 flex items-center justify-center mt-8"
              >
                {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Complete Registration'}
              </button>
            </form>
          </>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12 text-primary" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">Profile Completed!</h2>
            <p className="text-blue-100/60 mb-8">Redirecting you to your dashboard...</p>
            <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 2 }}
                className="h-full bg-upsa-gold"
              />
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
