// File: src/app/dashboard/employee/profile/page.tsx

'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { showNotification } from '@/store/slices/uiSlice';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { User, Mail, Phone, MapPin, Calendar, Briefcase } from 'lucide-react';
import { formatDate } from '@/utils/dateUtils';
import { employeeService } from '@/services/employee.service';
import { EmployeeUpdateRequest } from '@/types';

/** --- MOCK DATA --- */
const mockUser = {
  email: 'johndoe@example.com',
  employee: {
    employeeId: 'EMP-1001',
    firstName: 'John',
    lastName: 'Doe',
    nicNumber: '123456789V',
    dateOfBirth: '1990-05-15',
    gender: 'Male',
    phone: '+94771234567',
    address: '123 Main Street, Colombo, Sri Lanka',
    department: 'IT',
    designation: 'Software Engineer',
    joiningDate: '2018-07-01',
    employmentStatus: 'Permanent',
    emergencyContact: {
      name: 'Jane Doe',
      relationship: 'Wife',
      phone: '+94779876543',
      email: 'jane.doe@example.com',
    },
  },
};

/** --- MOCK SELECTOR HOOK --- */
const useMockSelector = () => {
  return mockUser;
};

/** --- COMPONENT --- */
export default function EmployeeProfilePage() {
  const dispatch = useAppDispatch();
  // Replace selector with mock for now
  const user = useMockSelector();
  const employee = user?.employee;
  
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<EmployeeUpdateRequest>({
    defaultValues: {
      address: employee?.address || '',
      phone: employee?.phone || '',
      emergencyContact: employee?.emergencyContact,
    },
  });

  const onSubmit = async (data: EmployeeUpdateRequest) => {
    setIsSubmitting(true);
    try {
      await employeeService.updateProfile(data); // will fail if no backend

      dispatch(
        showNotification({
          type: 'success',
          message: 'Profile update request submitted successfully!',
        })
      );
      
      setIsEditing(false);
    } catch (error: any) {
      dispatch(
        showNotification({
          type: 'error',
          message: error.message || 'Failed to update profile',
        })
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    reset();
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Profile"
        description="View and manage your personal information"
        action={
          !isEditing
            ? {
                label: 'Edit Profile',
                onClick: () => setIsEditing(true),
              }
            : undefined
        }
      />

      {/* Personal Information */}
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            {/* ... existing code remains unchanged ... */}
            {/* All fields will now populate from mockUser */}
          </div>
        </CardContent>
      </Card>

      {/* Employment Information */}
      <Card>
        <CardHeader>
          <CardTitle>Employment Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            {/* ... same as original code ... */}
          </div>
        </CardContent>
      </Card>

      {/* Editable Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle>Contact Information</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* ... same form code as original ... */}
          </form>

          {!isEditing && (
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Note:</strong> Any changes to your contact information will be submitted
                for HR approval before being updated.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
