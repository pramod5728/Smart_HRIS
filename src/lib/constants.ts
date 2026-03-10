// File: src/lib/constants.ts

import { UserRole, Permission, AttendanceStatus, LeaveRequestStatus, ApplicationStatus } from '@/types';

// ============================================================================
// APPLICATION CONSTANTS
// ============================================================================

export const APP_CONFIG = {
  NAME: 'Smart HRIS',
  VERSION: '1.0.0',
  DESCRIPTION: 'Intelligent Human Resource Information System',
  COMPANY_NAME: 'Your Company',
} as const;

// ============================================================================
// API CONFIGURATION
// ============================================================================

export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080/api',
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000,
} as const;

export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    CHANGE_PASSWORD: '/auth/change-password',
  },
  
  // Users
  USERS: {
    BASE: '/users',
    ME: '/users/me',
    BY_ID: (id: string) => `/users/${id}`,
    UPDATE_PROFILE: '/users/profile',
  },
  
  // Employees
  EMPLOYEES: {
    BASE: '/employees',
    BY_ID: (id: string) => `/employees/${id}`,
    SEARCH: '/employees/search',
    BY_DEPARTMENT: (dept: string) => `/employees/department/${dept}`,
  },
  
  // Recruitment
  VACANCIES: {
    BASE: '/vacancies',
    BY_ID: (id: string) => `/vacancies/${id}`,
    ACTIVE: '/vacancies/active',
    PUBLIC: '/vacancies/public',
  },
  
  APPLICATIONS: {
    BASE: '/applications',
    BY_ID: (id: string) => `/applications/${id}`,
    BY_VACANCY: (vacancyId: string) => `/applications/vacancy/${vacancyId}`,
    APPLY: '/applications/apply',
    FILTER: '/applications/filter',
    SHORTLIST: (id: string) => `/applications/${id}/shortlist`,
    REJECT: (id: string) => `/applications/${id}/reject`,
  },
  
  INTERVIEWS: {
    BASE: '/interviews',
    BY_ID: (id: string) => `/interviews/${id}`,
    BY_APPLICATION: (appId: string) => `/interviews/application/${appId}`,
    FEEDBACK: (id: string) => `/interviews/${id}/feedback`,
  },
  
  // Attendance
  ATTENDANCE: {
    BASE: '/attendance',
    BY_ID: (id: string) => `/attendance/${id}`,
    BULK: '/attendance/bulk',
    BY_EMPLOYEE: (empId: string) => `/attendance/employee/${empId}`,
    BY_DATE: (date: string) => `/attendance/date/${date}`,
    SUMMARY: '/attendance/summary',
  },
  
  // Leave
  LEAVE_TYPES: {
    BASE: '/leave-types',
    BY_ID: (id: string) => `/leave-types/${id}`,
  },
  
  LEAVE_BALANCE: {
    BASE: '/leave-balance',
    BY_EMPLOYEE: (empId: string) => `/leave-balance/employee/${empId}`,
  },
  
  LEAVE_REQUESTS: {
    BASE: '/leave-requests',
    BY_ID: (id: string) => `/leave-requests/${id}`,
    APPROVE: (id: string) => `/leave-requests/${id}/approve`,
    REJECT: (id: string) => `/leave-requests/${id}/reject`,
    PENDING: '/leave-requests/pending',
    BY_EMPLOYEE: (empId: string) => `/leave-requests/employee/${empId}`,
  },
  
  // Payroll
  SALARY_CONFIG: {
    BASE: '/salary-config',
    BY_EMPLOYEE: (empId: string) => `/salary-config/employee/${empId}`,
  },
  
  OVERTIME: {
    BASE: '/overtime',
    BY_EMPLOYEE: (empId: string) => `/overtime/employee/${empId}`,
  },
  
  PAYROLL: {
    BASE: '/payroll',
    PROCESS: '/payroll/process',
    BY_ID: (id: string) => `/payroll/${id}`,
    BY_EMPLOYEE: (empId: string) => `/payroll/employee/${empId}`,
    SUMMARY: '/payroll/summary',
    PAYSLIP: (id: string) => `/payroll/${id}/payslip`,
  },
  
  // Reports
  REPORTS: {
    BASE: '/reports',
    GENERATE: '/reports/generate',
    EXPORT: '/reports/export',
    DASHBOARD: '/reports/dashboard',
  },
  
  // Audit
  AUDIT: {
    BASE: '/audit-logs',
    SEARCH: '/audit-logs/search',
  },
  
  // File Upload
  FILES: {
    UPLOAD: '/files/upload',
    DOWNLOAD: (id: string) => `/files/${id}`,
  },
} as const;

// ============================================================================
// STORAGE KEYS
// ============================================================================

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'smart_hris_token',
  REFRESH_TOKEN: 'smart_hris_refresh_token',
  USER_DATA: 'smart_hris_user',
  THEME: 'smart_hris_theme',
  LANGUAGE: 'smart_hris_language',
  REMEMBER_ME: 'smart_hris_remember',
} as const;

// ============================================================================
// ROUTE PATHS
// ============================================================================

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  
  // Public
  CAREERS: '/careers',
  CAREER_DETAIL: (id: string) => `/careers/${id}`,
  
  // Dashboard
  DASHBOARD: '/dashboard',
  
  // HR Manager Routes
  HR_MANAGER: {
    DASHBOARD: '/dashboard/hr-manager',
    EMPLOYEES: '/dashboard/hr-manager/employees',
    EMPLOYEE_DETAIL: (id: string) => `/dashboard/hr-manager/employees/${id}`,
    RECRUITMENT: '/dashboard/hr-manager/recruitment',
    VACANCIES: '/dashboard/hr-manager/recruitment/vacancies',
    APPLICATIONS: '/dashboard/hr-manager/recruitment/applications',
    APPLICATION_DETAIL: (id: string) => `/dashboard/hr-manager/recruitment/applications/${id}`,
    INTERVIEWS: '/dashboard/hr-manager/recruitment/interviews',
    ATTENDANCE: '/dashboard/hr-manager/attendance',
    LEAVE: '/dashboard/hr-manager/leave',
    LEAVE_REQUESTS: '/dashboard/hr-manager/leave/requests',
    LEAVE_TYPES: '/dashboard/hr-manager/leave/types',
    PAYROLL: '/dashboard/hr-manager/payroll',
    SALARY_CONFIG: '/dashboard/hr-manager/payroll/salary-config',
    PROCESS_PAYROLL: '/dashboard/hr-manager/payroll/process',
    REPORTS: '/dashboard/hr-manager/reports',
    AUDIT: '/dashboard/hr-manager/audit',
    SETTINGS: '/dashboard/hr-manager/settings',
  },
  
  // HR Assistant Routes
  HR_ASSISTANT: {
    DASHBOARD: '/dashboard/hr-assistant',
    RECRUITMENT: '/dashboard/hr-assistant/recruitment',
    ATTENDANCE: '/dashboard/hr-assistant/attendance',
    LEAVE: '/dashboard/hr-assistant/leave',
  },
  
  // Employee Routes
  EMPLOYEE: {
    DASHBOARD: '/dashboard/employee',
    PROFILE: '/dashboard/employee/profile',
    ATTENDANCE: '/dashboard/employee/attendance',
    LEAVE: '/dashboard/employee/leave',
    LEAVE_REQUEST: '/dashboard/employee/leave/request',
    PAYSLIPS: '/dashboard/employee/payslips',
  },
} as const;

// ============================================================================
// PERMISSION MAPPINGS
// ============================================================================

export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  [UserRole.HR_MANAGER]: [
    Permission.VIEW_EMPLOYEES,
    Permission.CREATE_EMPLOYEE,
    Permission.UPDATE_EMPLOYEE,
    Permission.DELETE_EMPLOYEE,
    Permission.VIEW_VACANCIES,
    Permission.CREATE_VACANCY,
    Permission.UPDATE_VACANCY,
    Permission.DELETE_VACANCY,
    Permission.VIEW_APPLICATIONS,
    Permission.REVIEW_APPLICATIONS,
    Permission.MANAGE_INTERVIEWS,
    Permission.VIEW_ATTENDANCE,
    Permission.MARK_ATTENDANCE,
    Permission.EDIT_ATTENDANCE,
    Permission.VIEW_LEAVE,
    Permission.APPROVE_LEAVE,
    Permission.MANAGE_LEAVE_TYPES,
    Permission.VIEW_PAYROLL,
    Permission.PROCESS_PAYROLL,
    Permission.CONFIGURE_SALARY,
    Permission.VIEW_REPORTS,
    Permission.EXPORT_REPORTS,
    Permission.VIEW_AUDIT_LOGS,
    Permission.MANAGE_SETTINGS,
    Permission.MANAGE_USERS,
  ],
  
  [UserRole.HR_ASSISTANT]: [
    Permission.VIEW_EMPLOYEES,
    Permission.VIEW_VACANCIES,
    Permission.VIEW_APPLICATIONS,
    Permission.REVIEW_APPLICATIONS,
    Permission.VIEW_ATTENDANCE,
    Permission.MARK_ATTENDANCE,
    Permission.VIEW_LEAVE,
    Permission.APPROVE_LEAVE,
    Permission.VIEW_PAYROLL,
  ],
  
  [UserRole.EMPLOYEE]: [
    Permission.VIEW_LEAVE,
    Permission.APPLY_LEAVE,
    Permission.VIEW_OWN_PAYSLIP,
  ],
};

// ============================================================================
// UI CONSTANTS
// ============================================================================

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [10, 20, 50, 100],
} as const;

export const DATE_FORMATS = {
  DISPLAY: 'dd/MM/yyyy',
  DISPLAY_WITH_TIME: 'dd/MM/yyyy HH:mm',
  API: 'yyyy-MM-dd',
  API_WITH_TIME: "yyyy-MM-dd'T'HH:mm:ss",
} as const;

export const FILE_UPLOAD = {
  MAX_SIZE_MB: 5,
  MAX_SIZE_BYTES: 5 * 1024 * 1024,
  ALLOWED_CV_TYPES: ['.pdf', '.doc', '.docx'],
  ALLOWED_DOCUMENT_TYPES: ['.pdf', '.doc', '.docx', '.jpg', '.jpeg', '.png'],
  ALLOWED_IMAGE_TYPES: ['.jpg', '.jpeg', '.png'],
} as const;

// ============================================================================
// STATUS LABELS & COLORS
// ============================================================================

export const STATUS_LABELS = {
  ATTENDANCE: {
    [AttendanceStatus.PRESENT]: 'Present',
    [AttendanceStatus.ABSENT]: 'Absent',
    [AttendanceStatus.HALF_DAY]: 'Half Day',
    [AttendanceStatus.ON_LEAVE]: 'On Leave',
    [AttendanceStatus.HOLIDAY]: 'Holiday',
  },
  
  LEAVE: {
    [LeaveRequestStatus.PENDING]: 'Pending',
    [LeaveRequestStatus.APPROVED]: 'Approved',
    [LeaveRequestStatus.REJECTED]: 'Rejected',
    [LeaveRequestStatus.CANCELLED]: 'Cancelled',
  },
  
  APPLICATION: {
    [ApplicationStatus.PENDING]: 'Pending Review',
    [ApplicationStatus.QUALIFIED]: 'Qualified',
    [ApplicationStatus.NOT_QUALIFIED]: 'Not Qualified',
    [ApplicationStatus.REVIEW_REQUIRED]: 'Review Required',
    [ApplicationStatus.SHORTLISTED]: 'Shortlisted',
    [ApplicationStatus.REJECTED]: 'Rejected',
    [ApplicationStatus.SELECTED]: 'Selected',
    [ApplicationStatus.INTERVIEW_SCHEDULED]: 'Interview Scheduled',
  },
} as const;

export const STATUS_COLORS = {
  ATTENDANCE: {
    [AttendanceStatus.PRESENT]: 'text-green-700 bg-green-50 border-green-200',
    [AttendanceStatus.ABSENT]: 'text-red-700 bg-red-50 border-red-200',
    [AttendanceStatus.HALF_DAY]: 'text-yellow-700 bg-yellow-50 border-yellow-200',
    [AttendanceStatus.ON_LEAVE]: 'text-blue-700 bg-blue-50 border-blue-200',
    [AttendanceStatus.HOLIDAY]: 'text-purple-700 bg-purple-50 border-purple-200',
  },

  LEAVE: {
    [LeaveRequestStatus.PENDING]: 'text-yellow-700 bg-yellow-50 border-yellow-200',
    [LeaveRequestStatus.APPROVED]: 'text-green-700 bg-green-50 border-green-200',
    [LeaveRequestStatus.REJECTED]: 'text-red-700 bg-red-50 border-red-200',
    [LeaveRequestStatus.CANCELLED]: 'text-gray-700 bg-gray-50 border-gray-200',
  },

  APPLICATION: {
    [ApplicationStatus.PENDING]: 'text-gray-700 bg-gray-50 border-gray-200',
    [ApplicationStatus.QUALIFIED]: 'text-green-700 bg-green-50 border-green-200',
    [ApplicationStatus.NOT_QUALIFIED]: 'text-red-700 bg-red-50 border-red-200',
    [ApplicationStatus.REVIEW_REQUIRED]: 'text-yellow-700 bg-yellow-50 border-yellow-200',
    [ApplicationStatus.SHORTLISTED]: 'text-blue-700 bg-blue-50 border-blue-200',
    [ApplicationStatus.REJECTED]: 'text-red-700 bg-red-50 border-red-200',
    [ApplicationStatus.SELECTED]: 'text-green-700 bg-green-50 border-green-200',
    [ApplicationStatus.INTERVIEW_SCHEDULED]: 'text-purple-700 bg-purple-50 border-purple-200',
  },
} as const;

// ============================================================================
// BUSINESS RULES
// ============================================================================

export const BUSINESS_RULES = {
  PASSWORD: {
    MIN_LENGTH: 8,
    REQUIRE_UPPERCASE: true,
    REQUIRE_LOWERCASE: true,
    REQUIRE_NUMBER: true,
    REQUIRE_SPECIAL_CHAR: false,
  },
  LOGIN: {
    MAX_ATTEMPTS: 5,
    LOCKOUT_DURATION_MINUTES: 15,
  },
  LEAVE: {
    MIN_NOTICE_DAYS: 2,
    MAX_CONSECUTIVE_DAYS: 14,
  },
  ATTENDANCE: {
    EDIT_WINDOW_DAYS: 7,
    WORKING_DAYS_PER_MONTH: 22,
  },
  PAYROLL: {
    EPF_EMPLOYEE_RATE: 0.08,
    EPF_EMPLOYER_RATE: 0.12,
    ETF_EMPLOYER_RATE: 0.03,
  },
  CV: {
    QUALIFIED_THRESHOLD: 75,
    REVIEW_THRESHOLD: 50,
  },
} as const;

// ============================================================================
// DEPARTMENTS & DESIGNATIONS
// ============================================================================

export const DEPARTMENTS = [
  'Engineering',
  'Human Resources',
  'Finance',
  'Marketing',
  'Sales',
  'Operations',
  'Customer Service',
  'IT',
  'Administration',
] as const;

export const DESIGNATIONS = [
  'Software Engineer',
  'Senior Software Engineer',
  'Tech Lead',
  'Engineering Manager',
  'HR Manager',
  'HR Assistant',
  'Accountant',
  'Finance Manager',
  'Marketing Manager',
  'Sales Executive',
  'Operations Manager',
  'Customer Service Representative',
  'IT Administrator',
  'Office Administrator',
] as const;

// ============================================================================
// ERROR MESSAGES
// ============================================================================

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Your session has expired. Please login again.',
  FORBIDDEN: 'You do not have permission to perform this action.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'An error occurred. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  FILE_TOO_LARGE: `File size must be less than ${FILE_UPLOAD.MAX_SIZE_MB}MB.`,
  INVALID_FILE_TYPE: 'Invalid file type. Please upload a valid file.',
} as const;

// ============================================================================
// SUCCESS MESSAGES
// ============================================================================

export const SUCCESS_MESSAGES = {
  LOGIN: 'Login successful!',
  LOGOUT: 'Logged out successfully.',
  CREATE: 'Created successfully!',
  UPDATE: 'Updated successfully!',
  DELETE: 'Deleted successfully!',
  SAVE: 'Saved successfully!',
  SUBMIT: 'Submitted successfully!',
  APPROVE: 'Approved successfully!',
  REJECT: 'Rejected successfully!',
} as const;
