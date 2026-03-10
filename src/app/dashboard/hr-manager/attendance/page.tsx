// File: src/app/dashboard/hr-manager/attendance/page.tsx

'use client';

import React, { useEffect, useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Calendar, Save, Users } from 'lucide-react';
import { formatDateForAPI } from '@/utils/dateUtils';
import { AttendanceStatus } from '@/types';
import { STATUS_LABELS } from '@/lib/constants';

/* ================= MOCK DATA ================= */

const mockEmployees = [
  {
    employeeId: 'EMP-001',
    firstName: 'Nimal',
    lastName: 'Perera',
    department: 'Engineering',
    designation: 'Software Engineer',
  },
  {
    employeeId: 'EMP-002',
    firstName: 'Saman',
    lastName: 'Fernando',
    department: 'HR',
    designation: 'HR Executive',
  },
  {
    employeeId: 'EMP-003',
    firstName: 'Kavindu',
    lastName: 'Silva',
    department: 'Product',
    designation: 'UI/UX Designer',
  },
  {
    employeeId: 'EMP-004',
    firstName: 'Isuru',
    lastName: 'Jayasinghe',
    department: 'Engineering',
    designation: 'QA Engineer',
  },
  {
    employeeId: 'EMP-005',
    firstName: 'Tharindu',
    lastName: 'Weerasinghe',
    department: 'Infrastructure',
    designation: 'DevOps Engineer',
  },
];

/* ================= COMPONENT ================= */

export default function AttendancePage() {
  const [selectedDate, setSelectedDate] = useState(
    formatDateForAPI(new Date())
  );

  const [attendanceData, setAttendanceData] = useState<
    Record<string, AttendanceStatus>
  >({});

  const [isSaving, setIsSaving] = useState(false);

  /* Initialize mock attendance */
  useEffect(() => {
    const initialData: Record<string, AttendanceStatus> = {};
    mockEmployees.forEach((emp, index) => {
      initialData[emp.employeeId] =
        index % 4 === 0
          ? AttendanceStatus.ABSENT
          : index % 3 === 0
          ? AttendanceStatus.HALF_DAY
          : AttendanceStatus.PRESENT;
    });
    setAttendanceData(initialData);
  }, [selectedDate]);

  const handleStatusChange = (
    employeeId: string,
    status: AttendanceStatus
  ) => {
    setAttendanceData((prev) => ({
      ...prev,
      [employeeId]: status,
    }));
  };

  const handleMarkAllPresent = () => {
    const allPresent: Record<string, AttendanceStatus> = {};
    mockEmployees.forEach((emp) => {
      allPresent[emp.employeeId] = AttendanceStatus.PRESENT;
    });
    setAttendanceData(allPresent);
  };

  const handleSave = async () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert('✅ Attendance saved successfully (mock)');
    }, 1000);
  };

  const statusOptions = [
    { value: AttendanceStatus.PRESENT, label: STATUS_LABELS.ATTENDANCE[AttendanceStatus.PRESENT] },
    { value: AttendanceStatus.ABSENT, label: STATUS_LABELS.ATTENDANCE[AttendanceStatus.ABSENT] },
    { value: AttendanceStatus.HALF_DAY, label: STATUS_LABELS.ATTENDANCE[AttendanceStatus.HALF_DAY] },
    { value: AttendanceStatus.ON_LEAVE, label: STATUS_LABELS.ATTENDANCE[AttendanceStatus.ON_LEAVE] },
    { value: AttendanceStatus.HOLIDAY, label: STATUS_LABELS.ATTENDANCE[AttendanceStatus.HOLIDAY] },
  ];

  const summary = {
    present: Object.values(attendanceData).filter(
      (s) => s === AttendanceStatus.PRESENT
    ).length,
    absent: Object.values(attendanceData).filter(
      (s) => s === AttendanceStatus.ABSENT
    ).length,
    halfDay: Object.values(attendanceData).filter(
      (s) => s === AttendanceStatus.HALF_DAY
    ).length,
    onLeave: Object.values(attendanceData).filter(
      (s) => s === AttendanceStatus.ON_LEAVE
    ).length,
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Attendance Management"
        description="Mark and manage daily attendance"
      />

      {/* Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: 'Present', value: summary.present, color: 'text-green-600' },
          { label: 'Absent', value: summary.absent, color: 'text-red-600' },
          { label: 'Half Day', value: summary.halfDay, color: 'text-yellow-600' },
          { label: 'On Leave', value: summary.onLeave, color: 'text-blue-600' },
        ].map((item) => (
          <Card key={item.label}>
            <CardContent className="p-6 flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">{item.label}</p>
                <p className={`text-3xl font-bold ${item.color}`}>
                  {item.value}
                </p>
              </div>
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                <Users className="h-6 w-6 text-gray-600" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Attendance Form */}
      <Card>
        <CardHeader className="flex-row justify-between">
          <CardTitle>Mark Attendance</CardTitle>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleMarkAllPresent}>
              Mark All Present
            </Button>
            <Button onClick={handleSave} disabled={isSaving}>
              <Save className="h-4 w-4 mr-2" />
              {isSaving ? 'Saving...' : 'Save Attendance'}
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          {/* Date */}
          <div className="mb-6">
            <Label>Select Date</Label>
            <div className="flex items-center gap-2 mt-2">
              <Calendar className="h-4 w-4 text-gray-400" />
              <Input
                type="date"
                value={selectedDate}
                max={formatDateForAPI(new Date())}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="max-w-xs"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Designation</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {mockEmployees.map((employee) => (
                  <TableRow key={employee.employeeId}>
                    <TableCell className="font-medium">
                      {employee.employeeId}
                    </TableCell>
                    <TableCell>
                      {employee.firstName} {employee.lastName}
                    </TableCell>
                    <TableCell>{employee.department}</TableCell>
                    <TableCell>{employee.designation}</TableCell>
                    <TableCell>
                      <Select
                        options={statusOptions}
                        value={
                          attendanceData[employee.employeeId] ||
                          AttendanceStatus.PRESENT
                        }
                        onChange={(e) =>
                          handleStatusChange(
                            employee.employeeId,
                            e.target.value as AttendanceStatus
                          )
                        }
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
