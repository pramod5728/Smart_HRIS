// File: src/features/recruitment/components/VacancyForm.tsx

'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import { CreateVacancyRequest } from '@/types';
import { DEPARTMENTS } from '@/lib/constants';

interface VacancyFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: CreateVacancyRequest) => void;
  isSubmitting?: boolean;
  initialData?: Partial<CreateVacancyRequest>;
}

export const VacancyForm: React.FC<VacancyFormProps> = ({
  open,
  onOpenChange,
  onSubmit,
  isSubmitting = false,
  initialData,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateVacancyRequest>({
    defaultValues: initialData,
  });

  const handleFormSubmit = (data: CreateVacancyRequest) => {
    onSubmit(data);
    reset();
  };

  const departmentOptions = DEPARTMENTS.map((dept) => ({
    value: dept,
    label: dept,
  }));

  const employmentTypeOptions = [
    { value: 'Full-time', label: 'Full-time' },
    { value: 'Part-time', label: 'Part-time' },
    { value: 'Contract', label: 'Contract' },
    { value: 'Internship', label: 'Internship' },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {initialData ? 'Edit Job Vacancy' : 'Create Job Vacancy'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          {/* Job Title */}
          <div className="space-y-2">
            <Label htmlFor="jobTitle">Job Title *</Label>
            <Input
              id="jobTitle"
              placeholder="e.g., Senior Software Engineer"
              {...register('jobTitle', { required: 'Job title is required' })}
            />
            {errors.jobTitle && (
              <p className="text-sm text-red-500">{errors.jobTitle.message}</p>
            )}
          </div>

          {/* Department & Employment Type */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="department">Department *</Label>
              <Select
                id="department"
                options={[
                  { value: '', label: 'Select department' },
                  ...departmentOptions,
                ]}
                {...register('department', { required: 'Department is required' })}
              />
              {errors.department && (
                <p className="text-sm text-red-500">{errors.department.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="employmentType">Employment Type *</Label>
              <Select
                id="employmentType"
                options={[
                  { value: '', label: 'Select type' },
                  ...employmentTypeOptions,
                ]}
                {...register('employmentType', { required: 'Employment type is required' })}
              />
              {errors.employmentType && (
                <p className="text-sm text-red-500">{errors.employmentType.message}</p>
              )}
            </div>
          </div>

          {/* Location & Salary Range */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                placeholder="e.g., Colombo, Sri Lanka"
                {...register('location', { required: 'Location is required' })}
              />
              {errors.location && (
                <p className="text-sm text-red-500">{errors.location.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="salaryRange">Salary Range *</Label>
              <Input
                id="salaryRange"
                placeholder="e.g., LKR 100,000 - 150,000"
                {...register('salaryRange', { required: 'Salary range is required' })}
              />
              {errors.salaryRange && (
                <p className="text-sm text-red-500">{errors.salaryRange.message}</p>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Job Description *</Label>
            <Textarea
              id="description"
              placeholder="Provide a detailed description of the role..."
              rows={4}
              {...register('description', { required: 'Description is required' })}
            />
            {errors.description && (
              <p className="text-sm text-red-500">{errors.description.message}</p>
            )}
          </div>

          {/* Requirements */}
          <div className="space-y-2">
            <Label htmlFor="requirements">Requirements *</Label>
            <Textarea
              id="requirements"
              placeholder="List the required qualifications and skills..."
              rows={4}
              {...register('requirements', { required: 'Requirements are required' })}
            />
            {errors.requirements && (
              <p className="text-sm text-red-500">{errors.requirements.message}</p>
            )}
          </div>

          {/* Closing Date */}
          <div className="space-y-2">
            <Label htmlFor="closingDate">Closing Date *</Label>
            <Input
              id="closingDate"
              type="date"
              {...register('closingDate', { required: 'Closing date is required' })}
            />
            {errors.closingDate && (
              <p className="text-sm text-red-500">{errors.closingDate.message}</p>
            )}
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
              {isSubmitting ? 'Saving...' : initialData ? 'Update' : 'Create'} Vacancy
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};