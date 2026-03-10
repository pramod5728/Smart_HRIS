// File: src/app/dashboard/employee/payslips/page.tsx

'use client';

import React, { useMemo, useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { EmptyState } from '@/components/common/EmptyState';
import { Download, FileText } from 'lucide-react';
import { getCurrentMonthYear, getMonthName } from '@/utils/dateUtils';
import { formatCurrency } from '@/utils/formatUtils';

/* ---------------- MOCK DATA ---------------- */

const MOCK_PAYROLLS = [
  {
    payrollId: 'PR-001',
    month: 1,
    year: 2025,
    grossSalary: 180000,
    totalDeductions: 18000,
    netSalary: 162000,
  },
  {
    payrollId: 'PR-002',
    month: 2,
    year: 2025,
    grossSalary: 180000,
    totalDeductions: 19500,
    netSalary: 160500,
  },
];

/* ---------------- PAGE ---------------- */

export default function EmployeePayslipsPage() {
  const { year: currentYear } = getCurrentMonthYear();
  const [selectedYear, setSelectedYear] = useState(currentYear);

  // Filter mock payrolls by year
  const payrolls = useMemo(
    () => MOCK_PAYROLLS.filter((p) => p.year === selectedYear),
    [selectedYear]
  );

  // Group payrolls by month
  const payrollsByMonth = payrolls.reduce((acc, payroll) => {
    acc[payroll.month] = payroll;
    return acc;
  }, {} as Record<number, (typeof payrolls)[0]>);

  const yearOptions = Array.from({ length: 5 }, (_, i) => ({
    value: String(currentYear - i),
    label: String(currentYear - i),
  }));

  const handleDownloadPayslip = (payrollId: string, month: number) => {
    console.log(
      `Mock download: ${payrollId} - ${getMonthName(month)} ${selectedYear}`
    );
    alert('Mock payslip downloaded 🎉');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Payslips"
        description="View and download your salary slips"
      />

      {/* Year Filter */}
      <Card>
        <CardContent className="p-6">
          <div className="max-w-xs">
            <Label htmlFor="year">Select Year</Label>
            <Select
              id="year"
              options={yearOptions}
              value={String(selectedYear)}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
            />
          </div>
        </CardContent>
      </Card>

      {/* Payslips Grid */}
      {Object.keys(payrollsByMonth).length === 0 ? (
        <Card>
          <CardContent className="p-12">
            <EmptyState
              icon={<FileText className="w-full h-full" />}
              title="No payslips available"
              description={`No payslips found for ${selectedYear}`}
            />
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => {
            const payroll = payrollsByMonth[month];

            return (
              <Card
                key={month}
                className={
                  payroll
                    ? 'hover:shadow-lg transition-shadow'
                    : 'opacity-50'
                }
              >
                <CardHeader>
                  <CardTitle className="text-lg">
                    {getMonthName(month)} {selectedYear}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {payroll ? (
                    <>
                      <div className="space-y-3 mb-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">
                            Gross Salary:
                          </span>
                          <span className="font-semibold">
                            {formatCurrency(payroll.grossSalary)}
                          </span>
                        </div>

                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">
                            Deductions:
                          </span>
                          <span className="font-semibold text-red-600">
                            -{formatCurrency(payroll.totalDeductions)}
                          </span>
                        </div>

                        <div className="flex justify-between pt-2 border-t">
                          <span className="font-medium">Net Salary:</span>
                          <span className="font-bold text-lg text-green-600">
                            {formatCurrency(payroll.netSalary)}
                          </span>
                        </div>
                      </div>

                      <Button
                        className="w-full"
                        onClick={() =>
                          handleDownloadPayslip(payroll.payrollId, month)
                        }
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Download Payslip
                      </Button>
                    </>
                  ) : (
                    <div className="text-center py-8">
                      <FileText className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">
                        Not Available
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Payslip Information */}
      <Card>
        <CardHeader>
          <CardTitle>Understanding Your Payslip</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div>
              <p className="font-medium mb-1">Gross Salary</p>
              <p className="text-gray-600">
                Total salary including basic pay, allowances, and overtime
              </p>
            </div>
            <div>
              <p className="font-medium mb-1">Deductions</p>
              <p className="text-gray-600">
                EPF (8%), taxes, and other deductions from your gross salary
              </p>
            </div>
            <div>
              <p className="font-medium mb-1">Net Salary</p>
              <p className="text-gray-600">
                Take-home amount after all deductions (Gross - Deductions)
              </p>
            </div>
            <div>
              <p className="font-medium mb-1">
                Employer Contributions
              </p>
              <p className="text-gray-600">
                EPF (12%) and ETF (3%) contributions made by your employer
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
