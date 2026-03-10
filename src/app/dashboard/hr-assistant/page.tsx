// File: src/app/dashboard/hr-assistant/page.tsx

'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchDashboardMetrics } from '@/store/slices/dashboardSlice';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { Users, Calendar, Umbrella, Briefcase, Clock } from 'lucide-react';

export default function HRAssistantDashboard() {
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
      description: 'Active employees',
    },
    {
      title: 'Pending Leaves',
      value: metrics?.pendingLeaveRequests || 0,
      icon: <Umbrella className="h-8 w-8" />,
      color: 'bg-orange-500',
      description: 'Awaiting approval',
    },
    {
      title: "Today's Attendance",
      value: `${metrics?.todayAttendance?.percentage || 0}%`,
      icon: <Calendar className="h-8 w-8" />,
      color: 'bg-green-500',
      description: `${metrics?.todayAttendance?.present || 0} present`,
    },
    {
      title: 'Open Vacancies',
      value: metrics?.activeVacancies || 0,
      icon: <Briefcase className="h-8 w-8" />,
      color: 'bg-purple-500',
      description: 'Active job postings',
    },
  ];

  const quickActions = [
    {
      title: 'Mark Attendance',
      description: 'Record daily attendance',
      icon: <Calendar className="h-5 w-5" />,
      href: '/dashboard/hr-assistant/attendance',
    },
    {
      title: 'Review Leave Requests',
      description: 'Approve or reject leaves',
      icon: <Umbrella className="h-5 w-5" />,
      href: '/dashboard/hr-assistant/leave',
    },
    {
      title: 'View Applications',
      description: 'Review job applications',
      icon: <Briefcase className="h-5 w-5" />,
      href: '/dashboard/hr-assistant/recruitment',
    },
  ];

  const recentActivities = metrics?.recentActivities || [];

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome, ${user?.employee?.firstName || 'Assistant'}!`}
        description="Here's your dashboard overview"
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
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold mb-1">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.description}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions & Recent Activities */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Quick Actions */}
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {quickActions.map((action) => (
                <a
                  key={action.title}
                  href={action.href}
                  className="block p-3 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                      {action.icon}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{action.title}</p>
                      <p className="text-xs text-gray-500">{action.description}</p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-8">
                  No recent activities
                </p>
              ) : (
                recentActivities.map((activity) => (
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
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pending Tasks */}
      <Card>
        <CardHeader>
          <CardTitle>Pending Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {metrics?.pendingLeaveRequests ? (
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-orange-500" />
                  <div>
                    <p className="font-medium">Leave Requests Pending</p>
                    <p className="text-sm text-gray-600">
                      {metrics.pendingLeaveRequests} requests awaiting review
                    </p>
                  </div>
                </div>
                <a href="/dashboard/hr-assistant/leave">
                  <button className="px-4 py-2 text-sm font-medium bg-black text-white rounded-lg hover:bg-gray-800">
                    Review
                  </button>
                </a>
              </div>
            ) : (
              <p className="text-sm text-gray-500 text-center py-8">
                No pending tasks
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
