// File: src/features/recruitment/components/ApplyJobDialog.tsx

'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { JobVacancy, ApplyJobRequest } from '@/types';
import { recruitmentService } from '@/services/recruitment.service';
import { Upload, CheckCircle } from 'lucide-react';
import { FILE_UPLOAD } from '@/lib/constants';
import { isValidFileType, isValidFileSize } from '@/utils/validationUtils';

interface ApplyJobDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vacancy: JobVacancy;
  onSuccess: () => void;
}

export const ApplyJobDialog: React.FC<ApplyJobDialogProps> = ({
  open,
  onOpenChange,
  vacancy,
  onSuccess,
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string>('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Omit<ApplyJobRequest, 'cvFile' | 'vacancyId'>>();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileError('');

    // Validate file type
    if (!isValidFileType(file, FILE_UPLOAD.ALLOWED_CV_TYPES)) {
      setFileError('Please upload a PDF, DOC, or DOCX file');
      return;
    }

    // Validate file size
    if (!isValidFileSize(file)) {
      setFileError(`File size must be less than ${FILE_UPLOAD.MAX_SIZE_MB}MB`);
      return;
    }

    setCvFile(file);
  };

  const onSubmit = async (data: Omit<ApplyJobRequest, 'cvFile' | 'vacancyId'>) => {
    if (!cvFile) {
      setFileError('Please upload your CV');
      return;
    }

    setIsSubmitting(true);
    try {
      await recruitmentService.applyForJob({
        ...data,
        vacancyId: vacancy.vacancyId,
        cvFile,
      });

      setIsSuccess(true);
      setTimeout(() => {
        onOpenChange(false);
        reset();
        setCvFile(null);
        setIsSuccess(false);
        onSuccess();
      }, 2000);
    } catch (error: any) {
      setFileError(error.message || 'Failed to submit application');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Application Submitted!</h3>
            <p className="text-gray-600">
              Thank you for applying. We'll review your application and get back to you soon.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Apply for {vacancy.jobTitle}</DialogTitle>
          <DialogDescription>
            Fill in your details below to submit your application
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="candidateName">Full Name *</Label>
            <Input
              id="candidateName"
              placeholder="John Doe"
              {...register('candidateName', { required: 'Name is required' })}
            />
            {errors.candidateName && (
              <p className="text-sm text-red-500">{errors.candidateName.message}</p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="candidateEmail">Email *</Label>
            <Input
              id="candidateEmail"
              type="email"
              placeholder="john@example.com"
              {...register('candidateEmail', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
            />
            {errors.candidateEmail && (
              <p className="text-sm text-red-500">{errors.candidateEmail.message}</p>
            )}
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="candidatePhone">Phone Number *</Label>
            <Input
              id="candidatePhone"
              placeholder="+94 77 123 4567"
              {...register('candidatePhone', {
                required: 'Phone number is required',
              })}
            />
            {errors.candidatePhone && (
              <p className="text-sm text-red-500">{errors.candidatePhone.message}</p>
            )}
          </div>

          {/* CV Upload */}
          <div className="space-y-2">
            <Label htmlFor="cvFile">CV / Resume *</Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
              <input
                id="cvFile"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                className="hidden"
              />
              <label htmlFor="cvFile" className="cursor-pointer">
                <Upload className="h-10 w-10 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-1">
                  {cvFile ? cvFile.name : 'Click to upload or drag and drop'}
                </p>
                <p className="text-xs text-gray-500">
                  PDF, DOC, DOCX (Max {FILE_UPLOAD.MAX_SIZE_MB}MB)
                </p>
              </label>
            </div>
            {fileError && <p className="text-sm text-red-500">{fileError}</p>}
          </div>

          {/* Cover Letter */}
          <div className="space-y-2">
            <Label htmlFor="coverLetter">Cover Letter (Optional)</Label>
            <Textarea
              id="coverLetter"
              placeholder="Tell us why you're interested in this position..."
              rows={4}
              {...register('coverLetter')}
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit Application'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};