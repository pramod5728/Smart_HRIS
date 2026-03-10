// File: src/app/dashboard/hr-manager/employees/page.tsx

'use client';

import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchEmployees } from '@/store/slices/employeeSlice';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { Pagination } from '@/components/common/Pagination';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Search, Plus, Eye, Edit, Trash2 } from 'lucide-react';
import { formatDate } from '@/utils/dateUtils';
import { EmploymentStatus } from '@/types';
import Link from 'next/link';

// Mock data
const MOCK_EMPLOYEES = [
  {
    employeeId: 'EMP001',
    firstName: 'John',
    lastName: 'Doe',
    userId: 'john.doe@company.com',
    department: 'Engineering',
    designation: 'Senior Software Engineer',
    employmentStatus: 'ACTIVE' as EmploymentStatus,
    joiningDate: '2022-01-15',
  },
  {
    employeeId: 'EMP002',
    firstName: 'Jane',
    lastName: 'Smith',
    userId: 'jane.smith@company.com',
    department: 'Human Resources',
    designation: 'HR Manager',
    employmentStatus: 'ACTIVE' as EmploymentStatus,
    joiningDate: '2021-06-20',
  },
  {
    employeeId: 'EMP003',
    firstName: 'Michael',
    lastName: 'Johnson',
    userId: 'michael.johnson@company.com',
    department: 'Sales',
    designation: 'Sales Executive',
    employmentStatus: 'ON_LEAVE' as EmploymentStatus,
    joiningDate: '2023-03-10',
  },
  {
    employeeId: 'EMP004',
    firstName: 'Emily',
    lastName: 'Brown',
    userId: 'emily.brown@company.com',
    department: 'Marketing',
    designation: 'Marketing Specialist',
    employmentStatus: 'ACTIVE' as EmploymentStatus,
    joiningDate: '2022-08-05',
  },
  {
    employeeId: 'EMP005',
    firstName: 'David',
    lastName: 'Wilson',
    userId: 'david.wilson@company.com',
    department: 'Finance',
    designation: 'Financial Analyst',
    employmentStatus: 'RESIGNED' as EmploymentStatus,
    joiningDate: '2020-11-12',
  },
  {
    employeeId: 'EMP006',
    firstName: 'Sarah',
    lastName: 'Martinez',
    userId: 'sarah.martinez@company.com',
    department: 'Engineering',
    designation: 'DevOps Engineer',
    employmentStatus: 'ACTIVE' as EmploymentStatus,
    joiningDate: '2023-02-28',
  },
  {
    employeeId: 'EMP007',
    firstName: 'Robert',
    lastName: 'Taylor',
    userId: 'robert.taylor@company.com',
    department: 'Operations',
    designation: 'Operations Manager',
    employmentStatus: 'ACTIVE' as EmploymentStatus,
    joiningDate: '2021-04-18',
  },
  {
    employeeId: 'EMP008',
    firstName: 'Lisa',
    lastName: 'Anderson',
    userId: 'lisa.anderson@company.com',
    department: 'Customer Support',
    designation: 'Support Team Lead',
    employmentStatus: 'TERMINATED' as EmploymentStatus,
    joiningDate: '2022-09-22',
  },
];

export default function EmployeesPage() {
  const dispatch = useAppDispatch();
  const { employees, totalPages, currentPage, isLoading } = useAppSelector(
    (state) => state.employee
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [useMockData, setUseMockData] = useState(true); // Toggle for mock data

  // Filter mock data based on search query
  const filteredMockEmployees = MOCK_EMPLOYEES.filter((emp) =>
    searchQuery
      ? emp.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        emp.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        emp.userId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        emp.department.toLowerCase().includes(searchQuery.toLowerCase())
      : true
  );

  // Use mock data or real data
  const displayEmployees = useMockData ? filteredMockEmployees : employees;
  const displayTotalPages = useMockData ? 1 : totalPages;

  useEffect(() => {
    if (!useMockData) {
      dispatch(fetchEmployees({ page: page - 1, size: 10, search: searchQuery }));
    }
  }, [dispatch, page, searchQuery, useMockData]);

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    setPage(1);
  };

  const getStatusBadge = (status: EmploymentStatus) => {
    const variants = {
      [EmploymentStatus.ACTIVE]: 'bg-green-50 text-green-700 border-green-200',
      [EmploymentStatus.RESIGNED]: 'bg-gray-50 text-gray-700 border-gray-200',
      [EmploymentStatus.TERMINATED]: 'bg-red-50 text-red-700 border-red-200',
      [EmploymentStatus.ON_LEAVE]: 'bg-blue-50 text-blue-700 border-blue-200',
    };

    return (
      <Badge variant="outline" className={variants[status]}>
        {status}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Employees"
        description="Manage your organization's employees"
        action={{
          label: 'Add Employee',
          onClick: () => console.log('Add employee'),
          icon: <Plus className="h-4 w-4" />,
        }}
      />

      <Card>
        <CardContent className="p-6">
          {/* Search */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search employees by name, email, or department..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Table */}
          {isLoading && !useMockData ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner size="lg" />
            </div>
          ) : displayEmployees.length === 0 ? (
            <EmptyState
              title="No employees found"
              description={
                searchQuery
                  ? 'Try adjusting your search criteria'
                  : 'Get started by adding your first employee'
              }
              action={{
                label: 'Add Employee',
                onClick: () => console.log('Add employee'),
              }}
            />
          ) : (
            <>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Designation</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Joining Date</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {displayEmployees.map((employee) => (
                      <TableRow key={employee.employeeId}>
                        <TableCell className="font-medium">
                          {employee.employeeId}
                        </TableCell>
                        <TableCell>
                          {employee.firstName} {employee.lastName}
                        </TableCell>
                        <TableCell className="text-gray-600">
                          {employee.userId}
                        </TableCell>
                        <TableCell>{employee.department}</TableCell>
                        <TableCell>{employee.designation}</TableCell>
                        <TableCell>{getStatusBadge(employee.employmentStatus)}</TableCell>
                        <TableCell>{formatDate(employee.joiningDate)}</TableCell>
                        <TableCell>
                          <div className="flex items-center justify-end space-x-2">
                            <Link href={`/dashboard/hr-manager/employees/${employee.employeeId}`}>
                              <Button variant="ghost" size="icon">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </Link>
                            <Button variant="ghost" size="icon">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <Trash2 className="h-4 w-4 text-red-500" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              {displayTotalPages > 1 && (
                <div className="mt-6">
                  <Pagination
                    currentPage={page}
                    totalPages={displayTotalPages}
                    onPageChange={setPage}
                  />
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}