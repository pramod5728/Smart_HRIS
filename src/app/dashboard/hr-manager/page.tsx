// File: src/app/dashboard/hr-manager/page.tsx

'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchDashboardMetrics } from '@/store/slices/dashboardSlice';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { Users, Briefcase, Calendar, DollarSign, TrendingUp, Clock } from 'lucide-react';
import { formatCurrency, formatPercentage } from '@/utils/formatUtils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const COLORS = ['#000000', '#525252', '#737373', '#a3a3a3'];

export default function HRManagerDashboard() {
  const dispatch = useAppDispatch();
  const { metrics, isLoading } = useAppSelector((state) => state.dashboard);
  const user = useAppSelector((state) => state.auth.user);

  useEffect(() => {
    dispatch(fetchDashboardMetrics());
  }, [dispatch]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Employees',
      value: metrics?.totalEmployees || 0,
      icon: <Users className="h-8 w-8" />,
      color: 'bg-blue-500',
      change: '+12% from last month',
    },
    {
      title: 'Active Vacancies',
      value: metrics?.activeVacancies || 0,
      icon: <Briefcase className="h-8 w-8" />,
      color: 'bg-green-500',
      change: '3 closing this week',
    },
    {
      title: 'Attendance Today',
      value: `${metrics?.todayAttendance.percentage || 0}%`,
      icon: <Calendar className="h-8 w-8" />,
      color: 'bg-purple-500',
      change: `${metrics?.todayAttendance.present || 0} present`,
    },
    {
      title: 'Pending Leaves',
      value: metrics?.pendingLeaveRequests || 0,
      icon: <Clock className="h-8 w-8" />,
      color: 'bg-orange-500',
      change: 'Awaiting approval',
    },
  ];

  // Sample data for charts
  const attendanceData = [
    { month: 'Jan', percentage: 92 },
    { month: 'Feb', percentage: 89 },
    { month: 'Mar', percentage: 94 },
    { month: 'Apr', percentage: 91 },
    { month: 'May', percentage: 95 },
    { month: 'Jun', percentage: 93 },
  ];

  const departmentData = [
    { name: 'Engineering', value: 45 },
    { name: 'HR', value: 12 },
    { name: 'Finance', value: 18 },
    { name: 'Marketing', value: 25 },
  ];

  const recentActivities = metrics?.recentActivities || [
    {
      id: '1',
      type: 'leave',
      description: 'Leave request from John Doe approved',
      timestamp: new Date().toISOString(),
      user: 'HR Manager',
    },
    {
      id: '2',
      type: 'recruitment',
      description: 'New application for Software Engineer position',
      timestamp: new Date().toISOString(),
      user: 'System',
    },
    {
      id: '3',
      type: 'payroll',
      description: 'Payroll processed for December 2024',
      timestamp: new Date().toISOString(),
      user: 'HR Manager',
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome back, ${user?.employee?.firstName || 'Manager'}!`}
        description="Here's what's happening with your organization today."
      />

      {/* Stat Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`${stat.color} p-3 rounded-lg text-white`}>
                    {stat.icon}
                  </div>
                  <TrendingUp className="h-4 w-4 text-green-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold mb-1">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.change}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Attendance Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Attendance Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="percentage" 
                  stroke="#000000" 
                  strokeWidth={2}
                  dot={{ fill: '#000000', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Department Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Employee Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={departmentData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {departmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities & Quick Actions */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Recent Activities */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start space-x-3 pb-4 border-b last:border-0"
                >
                  <div className="w-2 h-2 mt-2 rounded-full bg-black" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      {activity.description}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(activity.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <button className="w-full text-left p-3 rounded-lg hover:bg-gray-100 transition-colors">
                <p className="font-medium text-sm">Post New Vacancy</p>
                <p className="text-xs text-gray-500">Create job opening</p>
              </button>
              <button className="w-full text-left p-3 rounded-lg hover:bg-gray-100 transition-colors">
                <p className="font-medium text-sm">Mark Attendance</p>
                <p className="text-xs text-gray-500">Record daily attendance</p>
              </button>
              <button className="w-full text-left p-3 rounded-lg hover:bg-gray-100 transition-colors">
                <p className="font-medium text-sm">Process Payroll</p>
                <p className="text-xs text-gray-500">Generate payslips</p>
              </button>
              <button className="w-full text-left p-3 rounded-lg hover:bg-gray-100 transition-colors">
                <p className="font-medium text-sm">View Reports</p>
                <p className="text-xs text-gray-500">Generate analytics</p>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}