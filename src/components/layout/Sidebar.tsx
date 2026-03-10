// File: src/components/layout/Sidebar.tsx

'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/utils/cn';
import { UserRole } from '@/types';
import { useAppSelector } from '@/store/hooks';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Calendar,
  Umbrella,
  DollarSign,
  FileText,
  Shield,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  roles: UserRole[];
}

const navigationItems: NavItem[] = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: <LayoutDashboard className="h-5 w-5" />,
    roles: [UserRole.HR_MANAGER, UserRole.HR_ASSISTANT, UserRole.EMPLOYEE],
  },
  {
    label: 'Employees',
    href: '/dashboard/hr-manager/employees',
    icon: <Users className="h-5 w-5" />,
    roles: [UserRole.HR_MANAGER, UserRole.HR_ASSISTANT],
  },
  {
    label: 'Recruitment',
    href: '/dashboard/hr-manager/recruitment',
    icon: <Briefcase className="h-5 w-5" />,
    roles: [UserRole.HR_MANAGER, UserRole.HR_ASSISTANT],
  },
  {
    label: 'Attendance',
    href: '/dashboard/hr-manager/attendance',
    icon: <Calendar className="h-5 w-5" />,
    roles: [UserRole.HR_MANAGER, UserRole.HR_ASSISTANT],
  },
  {
    label: 'Leave',
    href: '/dashboard/hr-manager/leave',
    icon: <Umbrella className="h-5 w-5" />,
    roles: [UserRole.HR_MANAGER, UserRole.HR_ASSISTANT, UserRole.EMPLOYEE],
  },
  {
    label: 'Payroll',
    href: '/dashboard/hr-manager/payroll',
    icon: <DollarSign className="h-5 w-5" />,
    roles: [UserRole.HR_MANAGER],
  },
  {
    label: 'Reports',
    href: '/dashboard/hr-manager/reports',
    icon: <FileText className="h-5 w-5" />,
    roles: [UserRole.HR_MANAGER],
  },
  {
    label: 'Audit',
    href: '/dashboard/hr-manager/audit',
    icon: <Shield className="h-5 w-5" />,
    roles: [UserRole.HR_MANAGER],
  },
  {
    label: 'Settings',
    href: '/dashboard/hr-manager/settings',
    icon: <Settings className="h-5 w-5" />,
    roles: [UserRole.HR_MANAGER],
  },
];

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  roleOverride?: UserRole; // new optional prop
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onToggle, roleOverride }) => {
  const pathname = usePathname();
  const user = useAppSelector((state) => state.auth.user);
  const role = roleOverride ?? user?.role ?? UserRole.HR_MANAGER; // fallback to HR Manager for UI testing

  const filteredNavigation = navigationItems.filter((item) =>
    role ? item.roles.includes(role) : false
  );

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 z-40 h-screen bg-white border-r border-gray-200 transition-all duration-300 ease-in-out',
          isOpen ? 'w-64' : 'w-0 lg:w-20',
          'lg:translate-x-0',
          !isOpen && '-translate-x-full lg:translate-x-0'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
            {isOpen && (
              <Link href="/dashboard" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">S</span>
                </div>
                <span className="font-bold text-lg">Smart HRIS</span>
              </Link>
            )}
            <button
              onClick={onToggle}
              className="hidden lg:block p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isOpen ? (
                <ChevronLeft className="h-5 w-5" />
              ) : (
                <ChevronRight className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4">
            <ul className="space-y-1 px-2">
              {filteredNavigation.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        'flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200',
                        isActive
                          ? 'bg-black text-white'
                          : 'text-gray-700 hover:bg-gray-100',
                        !isOpen && 'lg:justify-center'
                      )}
                    >
                      {item.icon}
                      {isOpen && <span className="font-medium">{item.label}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* User info */}
          {isOpen && user && (
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <span className="font-medium text-gray-700">
                    {user.email.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {user.employee?.firstName} {user.employee?.lastName}
                  </p>
                  <p className="text-xs text-gray-500 truncate">{user.role}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};