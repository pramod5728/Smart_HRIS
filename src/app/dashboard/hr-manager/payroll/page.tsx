// File: src/app/dashboard/hr-manager/payroll/page.tsx

'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { EmptyState } from '@/components/common/EmptyState';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { DollarSign, Download, Play, FileText } from 'lucide-react';
import { formatCurrency } from '@/utils/formatUtils';
import { getCurrentMonthYear, getMonthName } from '@/utils/dateUtils';
import { PayrollStatus } from '@/types';

/* -------------------------------------------------------------------------- */
/*                                  MOCK DATA                                 */
/* -------------------------------------------------------------------------- */

const generateMockPayrolls = (month: number, year: number) => {
  return Array.from({ length: 12 }).map((_, i) => {
    const basic = 80000 + i * 3000;
    const gross = basic + 15000;
    const epfEmployee = gross * 0.08;
    const epfEmployer = gross * 0.12;
    const etfEmployer = gross * 0.03;
    const deductions = epfEmployee + 5000;
    const net = gross - deductions;

    return {
      payrollId: `PAY-${year}-${month}-${i + 1}`,
      employee: {
        employeeId: `EMP-${100 + i}`,
        firstName: `Employee`,
        lastName: `${i + 1}`,
      },
      basicSalary: basic,
      grossSalary: gross,
      totalDeductions: deductions,
      netSalary: net,
      epfEmployee,
      epfEmployer,
      etfEmployer,
      status:
        i % 4 === 0 ? PayrollStatus.FINALIZED : PayrollStatus.DRAFT,
    };
  });
};

/* -------------------------------------------------------------------------- */

export default function PayrollPage() {
  const { month: currentMonth, year: currentYear } = getCurrentMonthYear();

  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [payrolls, setPayrolls] = useState<any[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    setPayrolls(generateMockPayrolls(selectedMonth, selectedYear));
  }, [selectedMonth, selectedYear]);

  const handleProcessPayroll = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setPayrolls(prev =>
        prev.map(p => ({
          ...p,
          status: PayrollStatus.FINALIZED,
        }))
      );
      setIsProcessing(false);
    }, 1200);
  };

  const handleDownloadPayslip = (id: string) => {
    alert(`Mock download started for ${id}`);
  };

  const monthOptions = Array.from({ length: 12 }, (_, i) => ({
    value: String(i + 1),
    label: getMonthName(i + 1),
  }));

  const yearOptions = Array.from({ length: 5 }, (_, i) => ({
    value: String(currentYear - i),
    label: String(currentYear - i),
  }));

  const summary = useMemo(
    () =>
      payrolls.reduce(
        (acc, p) => ({
          totalGross: acc.totalGross + p.grossSalary,
          totalDeductions: acc.totalDeductions + p.totalDeductions,
          totalNet: acc.totalNet + p.netSalary,
          totalEpfEmployee: acc.totalEpfEmployee + p.epfEmployee,
          totalEpfEmployer: acc.totalEpfEmployer + p.epfEmployer,
          totalEtfEmployer: acc.totalEtfEmployer + p.etfEmployer,
        }),
        {
          totalGross: 0,
          totalDeductions: 0,
          totalNet: 0,
          totalEpfEmployee: 0,
          totalEpfEmployer: 0,
          totalEtfEmployer: 0,
        }
      ),
    [payrolls]
  );

  const isPayrollFinalized = payrolls.some(
    p => p.status === PayrollStatus.FINALIZED
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Payroll Management"
        description="Mock payroll UI for testing"
      />

      {/* Controls */}
      <Card>
        <CardContent className="p-6 flex items-end gap-4">
          <div className="flex-1">
            <Label>Month</Label>
            <Select
              options={monthOptions}
              value={String(selectedMonth)}
              onChange={e => setSelectedMonth(Number(e.target.value))}
            />
          </div>
          <div className="flex-1">
            <Label>Year</Label>
            <Select
              options={yearOptions}
              value={String(selectedYear)}
              onChange={e => setSelectedYear(Number(e.target.value))}
            />
          </div>
          <Button
            onClick={handleProcessPayroll}
            disabled={isProcessing || isPayrollFinalized}
          >
            <Play className="h-4 w-4 mr-2" />
            {isProcessing ? 'Processing...' : 'Process Payroll'}
          </Button>
        </CardContent>
      </Card>

      {/* Summary */}
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: 'Total Gross', value: summary.totalGross },
          { label: 'Total Deductions', value: summary.totalDeductions },
          { label: 'Total Net', value: summary.totalNet },
        ].map(s => (
          <Card key={s.label}>
            <CardContent className="p-6 flex justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <p className="text-2xl font-bold">{formatCurrency(s.value)}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <DollarSign className="text-blue-600" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Payroll Table */}
      <Card>
        <CardHeader className="flex flex-row justify-between items-center">
          <CardTitle>
            Payroll Details – {getMonthName(selectedMonth)} {selectedYear}
          </CardTitle>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Summary
          </Button>
        </CardHeader>

        <CardContent>
          {payrolls.length === 0 ? (
            <EmptyState
              icon={<DollarSign className="w-full h-full" />}
              title="No payroll data"
              description="Process payroll to generate mock data"
            />
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Basic</TableHead>
                    <TableHead>Gross</TableHead>
                    <TableHead>Deductions</TableHead>
                    <TableHead>Net</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payrolls.map(p => (
                    <TableRow key={p.payrollId}>
                      <TableCell className="font-medium">
                        {p.employee.firstName} {p.employee.lastName}
                      </TableCell>
                      <TableCell>{formatCurrency(p.basicSalary)}</TableCell>
                      <TableCell>{formatCurrency(p.grossSalary)}</TableCell>
                      <TableCell>{formatCurrency(p.totalDeductions)}</TableCell>
                      <TableCell className="font-semibold">
                        {formatCurrency(p.netSalary)}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            p.status === PayrollStatus.FINALIZED
                              ? 'default'
                              : 'outline'
                          }
                        >
                          {p.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDownloadPayslip(p.payrollId)}
                        >
                          <FileText className="h-4 w-4 mr-1" />
                          Payslip
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* EPF / ETF */}
      {payrolls.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Statutory Contributions</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <p className="text-sm">EPF (Employee 8%)</p>
              <p className="text-xl font-bold">
                {formatCurrency(summary.totalEpfEmployee)}
              </p>
            </div>
            <div className="p-4 border rounded-lg">
              <p className="text-sm">EPF (Employer 12%)</p>
              <p className="text-xl font-bold">
                {formatCurrency(summary.totalEpfEmployer)}
              </p>
            </div>
            <div className="p-4 border rounded-lg">
              <p className="text-sm">ETF (Employer 3%)</p>
              <p className="text-xl font-bold">
                {formatCurrency(summary.totalEtfEmployer)}
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
