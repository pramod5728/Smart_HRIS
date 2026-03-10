// File: src/features/recruitment/components/InterviewScheduleForm.tsx

'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { CreateInterviewRequest } from '@/types';
import { employeeService } from '@/services/employee.service';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

interface InterviewScheduleFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  applicationId: string;
  onSubmit: (data: CreateInterviewRequest) => void;
  isSubmitting?: boolean;
}

export const InterviewScheduleForm: React.FC<InterviewScheduleFormProps> = ({
  open,
  onOpenChange,
  applicationId,
  onSubmit,
  isSubmitting = false,
}) => {
  const [employees, setEmployees] = useState<any[]>([]);
  const [isLoadingEmployees, setIsLoadingEmployees] = useState(false);
  const [selectedPanelMembers, setSelectedPanelMembers] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<CreateInterviewRequest>();

  useEffect(() => {
    if (open) {
      loadEmployees();
    }
  }, [open]);

  const loadEmployees = async () => {
    setIsLoadingEmployees(true);
    try {
      const data = await employeeService.getAll({ page: 0, size: 100 });
      setEmployees(data.content);
    } catch (error) {
      console.error('Failed to load employees:', error);
    } finally {
      setIsLoadingEmployees(false);
    }
  };

  const handleFormSubmit = (data: CreateInterviewRequest) => {
    onSubmit({
      ...data,
      applicationId,
      panelMembers: selectedPanelMembers,
    });
    reset();
    setSelectedPanelMembers([]);
  };

  const togglePanelMember = (employeeId: string) => {
    setSelectedPanelMembers((prev) =>
      prev.includes(employeeId)
        ? prev.filter((id) => id !== employeeId)
        : [...prev, employeeId]
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Schedule Interview</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          {/* Interview Title */}
          <div className="space-y-2">
            <Label htmlFor="interviewTitle">Interview Title *</Label>
            <Input
              id="interviewTitle"
              placeholder="e.g., Technical Round 1"
              {...register('interviewTitle', { required: 'Interview title is required' })}
            />
            {errors.interviewTitle && (
              <p className="text-sm text-red-500">{errors.interviewTitle.message}</p>
            )}
          </div>

          {/* Round Number */}
          <div className="space-y-2">
            <Label htmlFor="roundNumber">Round Number *</Label>
            <Input
              id="roundNumber"
              type="number"
              min="1"
              placeholder="1"
              {...register('roundNumber', {
                required: 'Round number is required',
                valueAsNumber: true,
              })}
            />
            {errors.roundNumber && (
              <p className="text-sm text-red-500">{errors.roundNumber.message}</p>
            )}
          </div>

          {/* Interview Date & Time */}
          <div className="space-y-2">
            <Label htmlFor="interviewDate">Interview Date & Time *</Label>
            <Input
              id="interviewDate"
              type="datetime-local"
              {...register('interviewDate', { required: 'Interview date is required' })}
            />
            {errors.interviewDate && (
              <p className="text-sm text-red-500">{errors.interviewDate.message}</p>
            )}
          </div>

          {/* Meeting Link */}
          <div className="space-y-2">
            <Label htmlFor="meetingLink">Meeting Link (Google Meet/Zoom) *</Label>
            <Input
              id="meetingLink"
              type="url"
              placeholder="https://meet.google.com/..."
              {...register('meetingLink', { required: 'Meeting link is required' })}
            />
            {errors.meetingLink && (
              <p className="text-sm text-red-500">{errors.meetingLink.message}</p>
            )}
          </div>

          {/* Panel Members */}
          <div className="space-y-2">
            <Label>Panel Members *</Label>
            {isLoadingEmployees ? (
              <div className="flex justify-center py-4">
                <LoadingSpinner />
              </div>
            ) : (
              <div className="border rounded-lg p-4 max-h-48 overflow-y-auto">
                {employees.length === 0 ? (
                  <p className="text-sm text-gray-500">No employees available</p>
                ) : (
                  <div className="space-y-2">
                    {employees.map((employee) => (
                      <label
                        key={employee.employeeId}
                        className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded"
                      >
                        <input
                          type="checkbox"
                          checked={selectedPanelMembers.includes(employee.employeeId)}
                          onChange={() => togglePanelMember(employee.employeeId)}
                          className="rounded"
                        />
                        <span className="text-sm">
                          {employee.firstName} {employee.lastName} - {employee.designation}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            )}
            {selectedPanelMembers.length === 0 && (
              <p className="text-sm text-gray-500">Select at least one panel member</p>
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
            <Button
              type="submit"
              disabled={isSubmitting || selectedPanelMembers.length === 0}
            >
              {isSubmitting ? 'Scheduling...' : 'Schedule Interview'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};