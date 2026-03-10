// File: src/app/dashboard/employee/leave/request/page.tsx

'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchLeaveTypes, fetchLeaveBalance } from '@/store/slices/leaveSlice';
import { showNotification } from '@/store/slices/uiSlice';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { CreateLeaveRequest } from '@/types';
import { leaveService } from '@/services/leave.service';
import { getDaysDifference, formatDateForAPI } from '@/utils/dateUtils';
import { AlertCircle } from 'lucide-react';

export default function RequestLeavePage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const { leaveTypes, balances, isLoading } = useAppSelector((state) => state.leave);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedLeaveType, setSelectedLeaveType] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [isHalfDay, setIsHalfDay] = useState(false);
  const [calculatedDays, setCalculatedDays] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<CreateLeaveRequest>();

  useEffect(() => {
    dispatch(fetchLeaveTypes());
    if (user?.employee?.employeeId) {
      dispatch(fetchLeaveBalance(user.employee.employeeId));
    }
  }, [dispatch, user]);

  // Calculate number of days
  useEffect(() => {
    if (fromDate && toDate) {
      const days = getDaysDifference(fromDate, toDate);
      const finalDays = isHalfDay ? 0.5 : days;
      setCalculatedDays(finalDays);
      setValue('numberOfDays', finalDays);
    }
  }, [fromDate, toDate, isHalfDay, setValue]);

  const onSubmit = async (data: CreateLeaveRequest) => {
    setIsSubmitting(true);
    try {
      await leaveService.createLeaveRequest(data);
      
      dispatch(
        showNotification({
          type: 'success',
          message: 'Leave request submitted successfully!',
        })
      );
      
      router.push('/dashboard/employee/leave');
    } catch (error: any) {
      dispatch(
        showNotification({
          type: 'error',
          message: error.message || 'Failed to submit leave request',
        })
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedBalance = balances.find(
    (b) => b.leaveTypeId === selectedLeaveType
  );

  const leaveTypeOptions = leaveTypes.map((type) => ({
    value: type.leaveTypeId,
    label: type.typeName,
  }));

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Request Leave"
        description="Submit a new leave request"
      />

      <div className="grid gap-6 md:grid-cols-3">
        {/* Form */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Leave Request Form</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Leave Type */}
              <div className="space-y-2">
                <Label htmlFor="leaveTypeId">Leave Type *</Label>
                <Select
                  id="leaveTypeId"
                  options={[
                    { value: '', label: 'Select leave type' },
                    ...leaveTypeOptions,
                  ]}
                  {...register('leaveTypeId', { required: 'Leave type is required' })}
                  onChange={(e) => {
                    setSelectedLeaveType(e.target.value);
                    setValue('leaveTypeId', e.target.value);
                  }}
                />
                {errors.leaveTypeId && (
                  <p className="text-sm text-red-500">{errors.leaveTypeId.message}</p>
                )}
              </div>

              {/* Date Range */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="fromDate">From Date *</Label>
                  <Input
                    id="fromDate"
                    type="date"
                    min={formatDateForAPI(new Date())}
                    {...register('fromDate', { required: 'From date is required' })}
                    onChange={(e) => {
                      setFromDate(e.target.value);
                      setValue('fromDate', e.target.value);
                    }}
                  />
                  {errors.fromDate && (
                    <p className="text-sm text-red-500">{errors.fromDate.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="toDate">To Date *</Label>
                  <Input
                    id="toDate"
                    type="date"
                    min={fromDate || formatDateForAPI(new Date())}
                    {...register('toDate', { required: 'To date is required' })}
                    onChange={(e) => {
                      setToDate(e.target.value);
                      setValue('toDate', e.target.value);
                    }}
                  />
                  {errors.toDate && (
                    <p className="text-sm text-red-500">{errors.toDate.message}</p>
                  )}
                </div>
              </div>

              {/* Half Day */}
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isHalfDay"
                  checked={isHalfDay}
                  onCheckedChange={(checked) => {
                    setIsHalfDay(checked as boolean);
                    setValue('isHalfDay', checked as boolean);
                  }}
                  {...register('isHalfDay')}
                />
                <Label htmlFor="isHalfDay" className="cursor-pointer">
                  Half Day Leave
                </Label>
              </div>

              {/* Number of Days (Read-only) */}
              <div className="space-y-2">
                <Label htmlFor="numberOfDays">Number of Days</Label>
                <Input
                  id="numberOfDays"
                  type="number"
                  step="0.5"
                  value={calculatedDays}
                  readOnly
                  className="bg-gray-50"
                />
              </div>

              {/* Reason */}
              <div className="space-y-2">
                <Label htmlFor="reason">Reason *</Label>
                <Textarea
                  id="reason"
                  placeholder="Please provide a reason for your leave request..."
                  rows={4}
                  {...register('reason', { required: 'Reason is required' })}
                />
                {errors.reason && (
                  <p className="text-sm text-red-500">{errors.reason.message}</p>
                )}
              </div>

              {/* Insufficient Balance Warning */}
              {selectedBalance && calculatedDays > selectedBalance.balance && (
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-yellow-900">Insufficient Leave Balance</p>
                      <p className="text-sm text-yellow-700 mt-1">
                        You have {selectedBalance.balance} days available, but requesting{' '}
                        {calculatedDays} days. This may result in no-pay leave.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex justify-end space-x-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Submitting...' : 'Submit Request'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Leave Balance Sidebar */}
        <Card>
          <CardHeader>
            <CardTitle>Your Leave Balance</CardTitle>
          </CardHeader>
          <CardContent>
            {balances.length === 0 ? (
              <p className="text-sm text-gray-500">No leave balance available</p>
            ) : (
              <div className="space-y-4">
                {balances.map((balance) => (
                  <div
                    key={balance.balanceId}
                    className={`p-4 border rounded-lg ${
                      balance.leaveTypeId === selectedLeaveType
                        ? 'border-black bg-gray-50'
                        : ''
                    }`}
                  >
                    <p className="text-sm text-gray-600 mb-2">
                      {balance.leaveType?.typeName}
                    </p>
                    <div className="flex items-baseline space-x-2">
                      <p className="text-2xl font-bold">{balance.balance}</p>
                      <p className="text-sm text-gray-500">days available</p>
                    </div>
                    <div className="mt-2 text-xs text-gray-600">
                      <p>Total: {balance.totalAllocated} days</p>
                      <p>Used: {balance.used} days</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Leave Policy Information */}
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm font-medium text-blue-900 mb-2">Leave Policy</p>
              <ul className="text-xs text-blue-700 space-y-1">
                <li>• Minimum 2 days notice required</li>
                <li>• Maximum 14 consecutive days</li>
                <li>• Approval subject to manager discretion</li>
                <li>• Emergency leaves require documentation</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}