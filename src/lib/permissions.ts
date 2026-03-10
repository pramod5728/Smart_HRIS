// File: src/lib/permissions.ts

import { UserRole, Permission } from '@/types';
import { ROLE_PERMISSIONS } from './constants';

/**
 * Check if a role has a specific permission
 */
export function hasPermission(role: UserRole, permission: Permission): boolean {
  const permissions = ROLE_PERMISSIONS[role] || [];
  return permissions.includes(permission);
}

/**
 * Check if a role has any of the specified permissions
 */
export function hasAnyPermission(role: UserRole, permissions: Permission[]): boolean {
  return permissions.some((permission) => hasPermission(role, permission));
}

/**
 * Check if a role has all of the specified permissions
 */
export function hasAllPermissions(role: UserRole, permissions: Permission[]): boolean {
  return permissions.every((permission) => hasPermission(role, permission));
}

/**
 * Get all permissions for a role
 */
export function getRolePermissions(role: UserRole): Permission[] {
  return ROLE_PERMISSIONS[role] || [];
}

/**
 * Check if user is HR Manager
 */
export function isHRManager(role: UserRole): boolean {
  return role === UserRole.HR_MANAGER;
}

/**
 * Check if user is HR Assistant
 */
export function isHRAssistant(role: UserRole): boolean {
  return role === UserRole.HR_ASSISTANT;
}

/**
 * Check if user is Employee
 */
export function isEmployee(role: UserRole): boolean {
  return role === UserRole.EMPLOYEE;
}

/**
 * Check if user is HR staff (Manager or Assistant)
 */
export function isHRStaff(role: UserRole): boolean {
  return isHRManager(role) || isHRAssistant(role);
}