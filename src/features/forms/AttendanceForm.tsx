// File: src/features/forms/AttendanceForm.tsx

'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { AttendanceEntryRequest, AttendanceStatus, Employee } from '@/types';
import { formatDateForAPI } from '@/utils/dateUtils';

interface AttendanceFormProps {
  employees: Employee[];
  onSubmit: (data: AttendanceEntryRequest) => void;
  isSubmitting?: boolean;
}

export const AttendanceForm: React.FC<AttendanceFormProps> = ({
  employees,
  onSubmit,
  isSubmitting = false,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AttendanceEntryRequest>({
    defaultValues: {
      date: formatDateForAPI(new Date()),
      status: AttendanceStatus.PRESENT,
    },
  });

  const handleFormSubmit = (data: AttendanceEntryRequest) => {
    onSubmit(data);
    reset();
  };

  const employeeOptions = employees.map((emp) => ({
    value: emp.employeeId,
    label: `${emp.firstName} ${emp.lastName} - ${emp.employeeId}`,
  }));

  const statusOptions = [
    { value: AttendanceStatus.PRESENT, label: 'Present' },
    { value: AttendanceStatus.ABSENT, label: 'Absent' },
    { value: AttendanceStatus.HALF_DAY, label: 'Half Day' },
    { value: AttendanceStatus.ON_LEAVE, label: 'On Leave' },
    { value: AttendanceStatus.HOLIDAY, label: 'Holiday' },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Mark Attendance</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="date">Date *</Label>
            <Input
              id="date"
              type="date"
              max={formatDateForAPI(new Date())}
              {...register('date', { required: 'Date is required' })}
            />
            {errors.date && (
              <p className="text-sm text-red-500">{errors.date.message}</p>
            )}
          </div>

          {/* Employee */}
          <div className="space-y-2">
            <Label htmlFor="employeeId">Employee *</Label>
            <Select
              id="employeeId"
              options={[
                { value: '', label: 'Select employee' },
                ...employeeOptions,
              ]}
              {...register('employeeId', { required: 'Employee is required' })}
            />
            {errors.employeeId && (
              <p className="text-sm text-red-500">{errors.employeeId.message}</p>
            )}
          </div>

          {/* Status */}
          <div className="space-y-2">
            <Label htmlFor="status">Status *</Label>
            <Select
              id="status"
              options={statusOptions}
              {...register('status', { required: 'Status is required' })}
            />
            {errors.status && (
              <p className="text-sm text-red-500">{errors.status.message}</p>
            )}
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Input
              id="notes"
              placeholder="Additional notes..."
              {...register('notes')}
            />
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : 'Mark Attendance'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};