'use client';

import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import Papa from 'papaparse';
import { Upload, FileText, CheckCircle2, AlertCircle, X, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { uploadVoters, type VoterRow } from '@/app/actions/voter-upload';

interface VoterUploadProps {
  electionId: string;
}

export default function VoterUpload({ electionId }: VoterUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [parsedData, setParsedData] = useState<VoterRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ count: number; skipped: number } | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setError(null);
    setSuccess(null);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const data = results.data as VoterRow[];
        setParsedData(data);
      },
      error: (err) => {
        setError(`Failed to parse CSV: ${err.message}`);
      }
    });
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'text/csv': ['.csv'] },
    multiple: false
  });

  const handleConfirmUpload = async () => {
    if (!parsedData) return;

    setIsUploading(true);
    try {
      const result = await uploadVoters(electionId, parsedData);
      if (result.success) {
        setSuccess({ count: result.count!, skipped: result.skipped! });
        setParsedData(null);
      } else {
        setError(result.error || 'Upload failed');
      }
    } catch {
      setError('An unexpected error occurred');
    } finally {

      setIsUploading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-upsa-blue mb-2">Upload Eligible Voters</h2>
        <p className="text-muted-foreground text-sm">Upload a CSV file containing student index numbers for this election.</p>
      </div>

      {!parsedData && !success && (
        <div 
          {...getRootProps()} 
          className={cn(
            "border-2 border-dashed rounded-3xl p-12 transition-all cursor-pointer flex flex-col items-center justify-center space-y-4",
            isDragActive ? "border-upsa-gold bg-upsa-gold/5 scale-[1.02]" : "border-border hover:border-upsa-blue/50 bg-card"
          )}
        >
          <input {...getInputProps()} />
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
            <Upload className={cn("w-8 h-8", isDragActive ? "text-upsa-gold" : "text-muted-foreground")} />
          </div>
          <div className="text-center">
            <p className="font-semibold">Click or drag CSV file here</p>
            <p className="text-xs text-muted-foreground mt-1">Expected format: index_number, category, department, jcr_hall</p>
          </div>
        </div>
      )}

      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-destructive/10 border border-destructive/20 rounded-xl flex items-center space-x-3 text-destructive"
          >
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm font-medium">{error}</p>
            <button onClick={() => setError(null)} className="ml-auto hover:opacity-70">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}

        {success && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-8 bg-primary/5 border border-primary/10 rounded-3xl text-center space-y-4"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary">Upload Successful!</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Successfully imported {success.count} voters. 
                {success.skipped > 0 && ` ${success.skipped} invalid rows were skipped.`}
              </p>
            </div>
            <button 
              onClick={() => setSuccess(null)}
              className="px-6 py-2 bg-primary text-white rounded-full text-sm font-bold hover:opacity-90 transition-opacity"
            >
              Upload Another
            </button>
          </motion.div>
        )}

        {parsedData && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border rounded-3xl overflow-hidden shadow-xl"
          >
            <div className="p-6 border-b flex justify-between items-center bg-muted/30">
              <div className="flex items-center space-x-3">
                <FileText className="text-upsa-blue w-5 h-5" />
                <span className="font-bold text-upsa-blue">File Preview ({parsedData.length} rows)</span>
              </div>
              <button onClick={() => setParsedData(null)} className="text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="max-h-60 overflow-y-auto p-0">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted/50 sticky top-0">
                  <tr>
                    <th className="px-6 py-3 font-semibold">Index Number</th>
                    <th className="px-6 py-3 font-semibold">Category</th>
                    <th className="px-6 py-3 font-semibold">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {parsedData.slice(0, 5).map((row, i) => (
                    <tr key={i} className="hover:bg-muted/20">
                      <td className="px-6 py-4 font-mono">{row.index_number}</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-0.5 rounded-full bg-upsa-blue/10 text-upsa-blue text-[10px] font-bold">
                          {row.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground truncate max-w-[200px]">
                        {row.department || row.jcr_hall || '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {parsedData.length > 5 && (
                <div className="p-4 text-center text-xs text-muted-foreground bg-muted/10">
                  And {parsedData.length - 5} more rows...
                </div>
              )}
            </div>

            <div className="p-6 bg-muted/30 border-t flex space-x-4">
              <button 
                onClick={handleConfirmUpload}
                disabled={isUploading}
                className="flex-1 bg-upsa-blue text-white py-3 rounded-xl font-bold hover:opacity-90 disabled:opacity-50 transition-all flex items-center justify-center"
              >
                {isUploading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  'Confirm & Import Voters'
                )}
              </button>
              <button 
                onClick={() => setParsedData(null)}
                className="px-6 py-3 border rounded-xl font-bold hover:bg-white transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
