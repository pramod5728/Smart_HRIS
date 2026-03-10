// File: src/app/dashboard/employee/page.tsx

'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { User, Calendar, Umbrella, DollarSign, FileText } from 'lucide-react';
import Link from 'next/link';

/* -------------------------------------------------------------------------- */
/*                                   MOCK DATA                                */
/* -------------------------------------------------------------------------- */

const mockUser = {
  employee: {
    employeeId: 'EMP-101',
    firstName: 'Sachindu',
    lastName: 'Dilshan',
    designation: 'Software Engineer',
    department: 'Engineering',
  },
};

const mockLeaveBalances = [
  {
    balanceId: 'LB-1',
    leaveType: { typeName: 'Annual Leave' },
    balance: 10,
    totalAllocated: 14,
    used: 4,
  },
  {
    balanceId: 'LB-2',
    leaveType: { typeName: 'Casual Leave' },
    balance: 5,
    totalAllocated: 7,
    used: 2,
  },
  {
    balanceId: 'LB-3',
    leaveType: { typeName: 'Medical Leave' },
    balance: 8,
    totalAllocated: 10,
    used: 2,
  },
  {
    balanceId: 'LB-4',
    leaveType: { typeName: 'No Pay Leave' },
    balance: 0,
    totalAllocated: 0,
    used: 3,
  },
];

/* -------------------------------------------------------------------------- */

export default function EmployeeDashboard() {
  const [isLoading, setIsLoading] = useState(true);
  const [user] = useState(mockUser);
  const [balances, setBalances] = useState<typeof mockLeaveBalances>([]);

  useEffect(() => {
    // Fake loading delay for UI testing
    setTimeout(() => {
      setBalances(mockLeaveBalances);
      setIsLoading(false);
    }, 900);
  }, []);

  const quickActions = [
    {
      title: 'My Profile',
      description: 'View and update personal info',
      icon: <User className="h-5 w-5" />,
      href: '/dashboard/employee/profile',
      color: 'bg-blue-500',
    },
    {
      title: 'Request Leave',
      description: 'Submit a new leave request',
      icon: <Umbrella className="h-5 w-5" />,
      href: '/dashboard/employee/leave/request',
      color: 'bg-green-500',
    },
    {
      title: 'My Attendance',
      description: 'View attendance records',
      icon: <Calendar className="h-5 w-5" />,
      href: '/dashboard/employee/attendance',
      color: 'bg-purple-500',
    },
    {
      title: 'Payslips',
      description: 'Download salary slips',
      icon: <DollarSign className="h-5 w-5" />,
      href: '/dashboard/employee/payslips',
      color: 'bg-orange-500',
    },
  ];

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
        title={`Welcome, ${user.employee.firstName}!`}
        description="Manage your personal information and requests"
      />

      {/* Employee Info */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center">
              <User className="h-10 w-10 text-gray-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">
                {user.employee.firstName} {user.employee.lastName}
              </h2>
              <p className="text-gray-600">{user.employee.designation}</p>
              <p className="text-sm text-gray-500">{user.employee.department}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {quickActions.map((action, index) => (
          <motion.div
            key={action.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <Link href={action.href}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardContent className="p-6">
                  <div
                    className={`${action.color} w-12 h-12 rounded-lg flex items-center justify-center text-white mb-4`}
                  >
                    {action.icon}
                  </div>
                  <h3 className="font-semibold mb-1">{action.title}</h3>
                  <p className="text-sm text-gray-600">{action.description}</p>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Leave Balance */}
      <Card>
        <CardHeader>
          <CardTitle>Leave Balance</CardTitle>
        </CardHeader>
        <CardContent>
          {balances.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-8">
              No leave balance information available
            </p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {balances.map(balance => (
                <div
                  key={balance.balanceId}
                  className="p-4 border rounded-lg"
                >
                  <p className="text-sm text-gray-600 mb-2">
                    {balance.leaveType.typeName}
                  </p>
                  <div className="flex items-baseline space-x-2">
                    <p className="text-3xl font-bold">{balance.balance}</p>
                    <p className="text-sm text-gray-500">
                      / {balance.totalAllocated}
                    </p>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Used: {balance.used} days
                  </p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Important Info */}
      <Card>
        <CardHeader>
          <CardTitle>Important Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start space-x-3">
              <FileText className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <p className="font-medium text-blue-900">
                  Company Policy Updates
                </p>
                <p className="text-sm text-blue-700 mt-1">
                  Please review the updated leave policy for 2024.
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-start space-x-3">
              <Calendar className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <p className="font-medium text-green-900">
                  Upcoming Holiday
                </p>
                <p className="text-sm text-green-700 mt-1">
                  Office will be closed on public holidays.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
