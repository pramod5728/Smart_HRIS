// File: src/app/dashboard/employee/leave/page.tsx

'use client';

import React, { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/common/EmptyState';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Plus, Umbrella } from 'lucide-react';
import { formatDate } from '@/utils/dateUtils';
import { STATUS_COLORS, STATUS_LABELS } from '@/lib/constants';

/* ---------------- MOCK DATA ---------------- */

const mockLeaveBalances = [
  {
    balanceId: 'LB-1',
    leaveType: { typeName: 'Annual Leave' },
    balance: 8,
    totalAllocated: 14,
    used: 6,
    carriedForward: 2,
  },
  {
    balanceId: 'LB-2',
    leaveType: { typeName: 'Casual Leave' },
    balance: 4,
    totalAllocated: 7,
    used: 3,
    carriedForward: 0,
  },
  {
    balanceId: 'LB-3',
    leaveType: { typeName: 'Medical Leave' },
    balance: 10,
    totalAllocated: 10,
    used: 0,
    carriedForward: 0,
  },
];

const mockLeaveRequests = [
  {
    requestId: 'LR-1',
    leaveType: { typeName: 'Annual Leave' },
    fromDate: '2025-01-10',
    toDate: '2025-01-12',
    numberOfDays: 3,
    isHalfDay: false,
    reason: 'Family vacation',
    appliedDate: '2025-01-02',
    status: 'APPROVED',
    comments: 'Enjoy your leave',
  },
  {
    requestId: 'LR-2',
    leaveType: { typeName: 'Casual Leave' },
    fromDate: '2025-02-05',
    toDate: '2025-02-05',
    numberOfDays: 0.5,
    isHalfDay: true,
    reason: 'Personal errand',
    appliedDate: '2025-02-04',
    status: 'PENDING',
    comments: '',
  },
  {
    requestId: 'LR-3',
    leaveType: { typeName: 'Medical Leave' },
    fromDate: '2025-03-01',
    toDate: '2025-03-02',
    numberOfDays: 2,
    isHalfDay: false,
    reason: 'Medical rest',
    appliedDate: '2025-02-28',
    status: 'REJECTED',
    comments: 'Medical certificate required',
  },
];

/* ---------------- PAGE ---------------- */

export default function EmployeeLeavePage() {
  const router = useRouter();

  // Use memo so UI feels closer to real data
  const balances = useMemo(() => mockLeaveBalances, []);
  const requests = useMemo(() => mockLeaveRequests, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Leave"
        description="View your leave balance and request history"
        action={{
          label: 'Request Leave',
          onClick: () => router.push('/dashboard/employee/leave/request'),
          icon: <Plus className="h-4 w-4" />,
        }}
      />

      {/* Leave Balance */}
      <Card>
        <CardHeader>
          <CardTitle>Leave Balance</CardTitle>
        </CardHeader>
        <CardContent>
          {balances.length === 0 ? (
            <EmptyState
              title="No leave balance"
              description="Your leave balance information will appear here"
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {balances.map((balance) => (
                <div
                  key={balance.balanceId}
                  className="p-6 border rounded-lg hover:shadow-md transition-shadow"
                >
                  <p className="text-sm text-gray-600 mb-2">
                    {balance.leaveType?.typeName}
                  </p>
                  <div className="flex items-baseline space-x-2 mb-3">
                    <p className="text-4xl font-bold">{balance.balance}</p>
                    <p className="text-lg text-gray-500">
                      / {balance.totalAllocated}
                    </p>
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Used:</span>
                      <span className="font-medium">
                        {balance.used} days
                      </span>
                    </div>
                    {balance.carriedForward > 0 && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">
                          Carried Forward:
                        </span>
                        <span className="font-medium">
                          {balance.carriedForward} days
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Leave Requests History */}
      <Card>
        <CardHeader>
          <CardTitle>Leave Request History</CardTitle>
        </CardHeader>
        <CardContent>
          {requests.length === 0 ? (
            <EmptyState
              icon={<Umbrella className="w-full h-full" />}
              title="No leave requests"
              description="You haven't submitted any leave requests yet"
              action={{
                label: 'Request Leave',
                onClick: () =>
                  router.push('/dashboard/employee/leave/request'),
              }}
            />
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Leave Type</TableHead>
                    <TableHead>From Date</TableHead>
                    <TableHead>To Date</TableHead>
                    <TableHead>Days</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Applied Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Comments</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {requests.map((request) => (
                    <TableRow key={request.requestId}>
                      <TableCell className="font-medium">
                        {request.leaveType?.typeName}
                      </TableCell>
                      <TableCell>
                        {formatDate(request.fromDate)}
                      </TableCell>
                      <TableCell>
                        {formatDate(request.toDate)}
                      </TableCell>
                      <TableCell>
                        {request.numberOfDays}{' '}
                        {request.isHalfDay ? '(Half)' : ''}
                      </TableCell>
                      <TableCell className="max-w-xs truncate">
                        {request.reason}
                      </TableCell>
                      <TableCell>
                        {formatDate(request.appliedDate)}
                      </TableCell>
                      <TableCell>
                        <StatusBadge
                          status={request.status}
                          colorClass={
                            STATUS_COLORS.LEAVE[request.status]
                          }
                          label={
                            STATUS_LABELS.LEAVE[request.status]
                          }
                        />
                      </TableCell>
                      <TableCell className="max-w-xs truncate">
                        {request.comments || '-'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
