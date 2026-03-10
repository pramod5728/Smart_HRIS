// File: src/lib/auth.ts

import { User, UserRole } from '@/types';
import { ROUTES } from './constants';

/**
 * Get default route based on user role
 */
export function getDefaultRoute(role: UserRole): string {
  switch (role) {
    case UserRole.HR_MANAGER:
      return ROUTES.HR_MANAGER.DASHBOARD;
    case UserRole.HR_ASSISTANT:
      return ROUTES.HR_ASSISTANT.DASHBOARD;
    case UserRole.EMPLOYEE:
      return ROUTES.EMPLOYEE.DASHBOARD;
    default:
      return ROUTES.DASHBOARD;
  }
}

/**
 * Check if route is accessible by user role
 */
export function canAccessRoute(route: string, role: UserRole): boolean {
  // Public routes
  const publicRoutes = [ROUTES.LOGIN, ROUTES.CAREERS, ROUTES.FORGOT_PASSWORD];
  if (publicRoutes.some((r) => route.startsWith(r))) {
    return true;
  }

  // Role-based routes
  if (route.startsWith('/dashboard/hr-manager')) {
    return role === UserRole.HR_MANAGER;
  }

  if (route.startsWith('/dashboard/hr-assistant')) {
    return role === UserRole.HR_ASSISTANT || role === UserRole.HR_MANAGER;
  }

  if (route.startsWith('/dashboard/employee')) {
    return role === UserRole.EMPLOYEE;
  }

  // Default dashboard
  if (route === ROUTES.DASHBOARD) {
    return true;
  }

  return false;
}

/**
 * Validate password strength
 */
export function validatePassword(password: string): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }

  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }

  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }

  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}