'use client';

import React from 'react';
import VoterUpload from '@/components/admin/VoterUpload';

export default function AdminVotersPage() {
  // In a real app, this would be the actual election ID from the URL/context
  const mockElectionId = "123e4567-e89b-12d3-a456-426614174000";

  return (
    <div className="min-h-screen bg-muted/30 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-upsa-blue tracking-tight mb-2">
            Election Management
          </h1>
          <p className="text-muted-foreground">
            Configure eligibility and manage student voter lists.
          </p>
        </div>
        
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-border/50">
          <VoterUpload electionId={mockElectionId} />
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass p-6 rounded-2xl bg-white">
            <h3 className="font-bold text-upsa-blue mb-2">CSV Formatting Guide</h3>
            <ul className="text-xs text-muted-foreground space-y-2 list-disc list-inside">
              <li>Columns: <code className="bg-muted px-1">index_number</code>, <code className="bg-muted px-1">category</code>, <code className="bg-muted px-1">department</code>, <code className="bg-muted px-1">jcr_hall</code></li>
              <li>Categories: SRC, DEPARTMENTAL, JCR</li>
              <li>Index format must match official Registrar records.</li>
            </ul>
          </div>
          <div className="glass p-6 rounded-2xl bg-white">
            <h3 className="font-bold text-upsa-blue mb-2">Validation Rules</h3>
            <p className="text-xs text-muted-foreground">
              Rows missing mandatory fields (e.g. Department for Dept elections) will be automatically flagged and skipped during the import process.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
