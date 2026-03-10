// File: src/app/dashboard/hr-manager/leave/page.tsx

'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/common/EmptyState';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { StatusBadge } from '@/components/common/StatusBadge';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import {
  Umbrella,
  CheckCircle,
  XCircle,
  Clock,
  Brain,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

import { LeaveRequestStatus, LeaveRequest } from '@/types';
import { formatDate } from '@/utils/dateUtils';
import { STATUS_COLORS, STATUS_LABELS } from '@/lib/constants';

/* -------------------------------------------------------------------------- */
/*                               MOCK DATA                                    */
/* -------------------------------------------------------------------------- */

const PAGE_SIZE = 5;

const generateAIScore = (id: number) => {
  // deterministic fake AI score
  return (id * 37) % 101;
};

const getAIRisk = (score: number) => {
  if (score >= 75) return { label: 'High', color: 'bg-red-500' };
  if (score >= 40) return { label: 'Medium', color: 'bg-yellow-500' };
  return { label: 'Low', color: 'bg-green-500' };
};

const MOCK_LEAVE_REQUESTS: LeaveRequest[] = Array.from({ length: 25 }).map((_, i) => {
  const aiScore = generateAIScore(i + 1);
  return {
    requestId: `REQ-${i + 1}`,
    employee: {
      firstName: `Employee`,
      lastName: `${i + 1}`,
    },
    leaveType: {
      typeName: ['Annual', 'Medical', 'Casual'][i % 3],
    },
    fromDate: new Date(2026, 0, i + 1).toISOString(),
    toDate: new Date(2026, 0, i + 2).toISOString(),
    numberOfDays: 1 + (i % 3),
    reason: 'Personal reasons',
    status:
      i % 3 === 0
        ? LeaveRequestStatus.PENDING
        : i % 3 === 1
        ? LeaveRequestStatus.APPROVED
        : LeaveRequestStatus.REJECTED,
    appliedDate: new Date(2025, 11, i + 1).toISOString(),
    // @ts-ignore – UI-only AI mock
    aiScore,
  };
});

/* -------------------------------------------------------------------------- */

export default function LeavePage() {
  const [requests, setRequests] = useState<LeaveRequest[]>([]);
  const [page, setPage] = useState(1);

  const [selectedRequest, setSelectedRequest] = useState<LeaveRequest | null>(null);
  const [showApproveDialog, setShowApproveDialog] = useState(false);
  const [showRejectDialog, setShowRejectDialog] = useState(false);

  useEffect(() => {
    // load mock data
    setRequests(MOCK_LEAVE_REQUESTS);
  }, []);

  const totalPages = Math.ceil(requests.length / PAGE_SIZE);

  const paginatedRequests = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return requests.slice(start, start + PAGE_SIZE);
  }, [requests, page]);

  const pendingRequests = requests.filter(r => r.status === LeaveRequestStatus.PENDING);
  const approvedRequests = requests.filter(r => r.status === LeaveRequestStatus.APPROVED);
  const rejectedRequests = requests.filter(r => r.status === LeaveRequestStatus.REJECTED);

  const handleApprove = () => {
    if (!selectedRequest) return;
    setRequests(prev =>
      prev.map(r =>
        r.requestId === selectedRequest.requestId
          ? { ...r, status: LeaveRequestStatus.APPROVED }
          : r
      )
    );
    setShowApproveDialog(false);
  };

  const handleReject = () => {
    if (!selectedRequest) return;
    setRequests(prev =>
      prev.map(r =>
        r.requestId === selectedRequest.requestId
          ? { ...r, status: LeaveRequestStatus.REJECTED }
          : r
      )
    );
    setShowRejectDialog(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Leave Management"
        description="Review and manage employee leave requests (Mock UI)"
      />

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { title: 'Pending', value: pendingRequests.length, icon: <Clock />, color: 'bg-yellow-500' },
          { title: 'Approved', value: approvedRequests.length, icon: <CheckCircle />, color: 'bg-green-500' },
          { title: 'Rejected', value: rejectedRequests.length, icon: <XCircle />, color: 'bg-red-500' },
        ].map(stat => (
          <Card key={stat.title}>
            <CardContent className="p-6 flex justify-between items-center">
              <div>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
              <div className={`${stat.color} text-white p-3 rounded-lg`}>
                {stat.icon}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Leave Requests</CardTitle>
        </CardHeader>
        <CardContent>
          {paginatedRequests.length === 0 ? (
            <EmptyState
              icon={<Umbrella className="w-full h-full" />}
              title="No leave requests"
              description="Mock data not loaded"
            />
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Leave Type</TableHead>
                    <TableHead>Dates</TableHead>
                    <TableHead>Days</TableHead>
                    <TableHead>AI Score</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedRequests.map((request: any) => {
                    const risk = getAIRisk(request.aiScore);
                    return (
                      <TableRow key={request.requestId}>
                        <TableCell className="font-medium">
                          {request.employee.firstName} {request.employee.lastName}
                        </TableCell>
                        <TableCell>{request.leaveType.typeName}</TableCell>
                        <TableCell>
                          {formatDate(request.fromDate)} → {formatDate(request.toDate)}
                        </TableCell>
                        <TableCell>{request.numberOfDays}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Brain className="w-4 h-4" />
                            <span className="font-semibold">{request.aiScore}</span>
                            <span
                              className={`text-xs text-white px-2 py-0.5 rounded ${risk.color}`}
                            >
                              {risk.label}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <StatusBadge
                            status={request.status}
                            colorClass={STATUS_COLORS.LEAVE[request.status]}
                            label={STATUS_LABELS.LEAVE[request.status]}
                          />
                        </TableCell>
                        <TableCell className="text-right">
                          {request.status === LeaveRequestStatus.PENDING && (
                            <div className="flex justify-end gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setSelectedRequest(request);
                                  setShowApproveDialog(true);
                                }}
                              >
                                Approve
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setSelectedRequest(request);
                                  setShowRejectDialog(true);
                                }}
                              >
                                Reject
                              </Button>
                            </div>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>

              {/* Pagination */}
              <div className="flex justify-between items-center mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page === 1}
                  onClick={() => setPage(p => p - 1)}
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Prev
                </Button>
                <span className="text-sm">
                  Page {page} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page === totalPages}
                  onClick={() => setPage(p => p + 1)}
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Dialogs */}
      <ConfirmDialog
        open={showApproveDialog}
        onOpenChange={setShowApproveDialog}
        title="Approve Leave"
        description="Approve this leave request?"
        confirmLabel="Approve"
        onConfirm={handleApprove}
      />

      <ConfirmDialog
        open={showRejectDialog}
        onOpenChange={setShowRejectDialog}
        title="Reject Leave"
        description="Reject this leave request?"
        confirmLabel="Reject"
        variant="destructive"
        onConfirm={handleReject}
      />
    </div>
  );
}
