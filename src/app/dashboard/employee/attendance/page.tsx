// File: src/app/dashboard/employee/attendance/page.tsx

'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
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
import { Calendar, TrendingUp } from 'lucide-react';
import {
  formatDate,
  getCurrentMonthYear,
  getMonthName,
} from '@/utils/dateUtils';
import { AttendanceStatus } from '@/types';
import { STATUS_COLORS, STATUS_LABELS } from '@/lib/constants';
import { formatPercentage } from '@/utils/formatUtils';

/* ---------------- MOCK DATA ---------------- */

const STATUSES = [
  AttendanceStatus.PRESENT,
  AttendanceStatus.ABSENT,
  AttendanceStatus.HALF_DAY,
  AttendanceStatus.ON_LEAVE,
];

const generateMockAttendance = (month: number, year: number) => {
  const daysInMonth = new Date(year, month, 0).getDate();

  return Array.from({ length: daysInMonth }, (_, i) => {
    const status = STATUSES[Math.floor(Math.random() * STATUSES.length)];

    return {
      attendanceId: `ATT-${year}-${month}-${i + 1}`,
      date: new Date(year, month - 1, i + 1).toISOString(),
      status,
      recordedBy: 'System',
      notes:
        status === AttendanceStatus.ABSENT
          ? 'No show'
          : status === AttendanceStatus.ON_LEAVE
          ? 'Approved leave'
          : '',
    };
  });
};

/* ---------------- PAGE ---------------- */

export default function EmployeeAttendancePage() {
  const { month: currentMonth, year: currentYear } = getCurrentMonthYear();

  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [selectedYear, setSelectedYear] = useState(currentYear);

  // MOCK RECORDS
  const records = useMemo(
    () => generateMockAttendance(selectedMonth, selectedYear),
    [selectedMonth, selectedYear]
  );

  /* ---------------- STATS ---------------- */

  const stats = records.reduce(
    (acc, record) => {
      if (record.status === AttendanceStatus.PRESENT) acc.present++;
      else if (record.status === AttendanceStatus.ABSENT) acc.absent++;
      else if (record.status === AttendanceStatus.HALF_DAY) acc.halfDay++;
      else if (record.status === AttendanceStatus.ON_LEAVE) acc.onLeave++;
      return acc;
    },
    { present: 0, absent: 0, halfDay: 0, onLeave: 0 }
  );

  const totalDays = records.length;
  const attendancePercentage =
    totalDays > 0
      ? ((stats.present + stats.halfDay * 0.5) / totalDays) * 100
      : 0;

  /* ---------------- FILTER OPTIONS ---------------- */

  const monthOptions = Array.from({ length: 12 }, (_, i) => ({
    value: String(i + 1),
    label: getMonthName(i + 1),
  }));

  const yearOptions = Array.from({ length: 3 }, (_, i) => ({
    value: String(currentYear - i),
    label: String(currentYear - i),
  }));

  /* ---------------- UI ---------------- */

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Attendance"
        description="View your attendance records and statistics"
      />

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-end space-x-4">
            <div className="flex-1">
              <Label htmlFor="month">Month</Label>
              <Select
                id="month"
                options={monthOptions}
                value={String(selectedMonth)}
                onChange={(e) => setSelectedMonth(Number(e.target.value))}
              />
            </div>
            <div className="flex-1">
              <Label htmlFor="year">Year</Label>
              <Select
                id="year"
                options={yearOptions}
                value={String(selectedYear)}
                onChange={(e) => setSelectedYear(Number(e.target.value))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Attendance Rate</p>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </div>
            <p className="text-3xl font-bold">
              {formatPercentage(attendancePercentage)}
            </p>
          </CardContent>
        </Card>

        <StatCard label="Present" value={stats.present} color="text-green-600" />
        <StatCard label="Absent" value={stats.absent} color="text-red-600" />
        <StatCard label="Half Day" value={stats.halfDay} color="text-yellow-600" />
        <StatCard label="On Leave" value={stats.onLeave} color="text-blue-600" />
      </div>

      {/* Attendance Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            Attendance Records – {getMonthName(selectedMonth)} {selectedYear}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {records.length === 0 ? (
            <EmptyState
              icon={<Calendar className="w-full h-full" />}
              title="No attendance records"
              description="Attendance records for this period will appear here"
            />
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Day</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Recorded By</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {records.map((record) => (
                    <TableRow key={record.attendanceId}>
                      <TableCell className="font-medium">
                        {formatDate(record.date)}
                      </TableCell>
                      <TableCell>
                        {new Date(record.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                        })}
                      </TableCell>
                      <TableCell>
                        <StatusBadge
                          status={record.status}
                          colorClass={
                            STATUS_COLORS.ATTENDANCE[record.status]
                          }
                          label={STATUS_LABELS.ATTENDANCE[record.status]}
                        />
                      </TableCell>
                      <TableCell className="text-gray-600">
                        {record.recordedBy}
                      </TableCell>
                      <TableCell className="text-gray-600">
                        {record.notes || '-'}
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

/* ---------------- SMALL STAT CARD ---------------- */

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <Card>
      <CardContent className="p-6">
        <p className="text-sm text-gray-600 mb-2">{label}</p>
        <p className={`text-3xl font-bold ${color}`}>{value}</p>
      </CardContent>
    </Card>
  );
}
