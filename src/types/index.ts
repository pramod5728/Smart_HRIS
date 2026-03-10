// File: src/types/index.ts

// ============================================================================
// USER & AUTHENTICATION TYPES
// ============================================================================

export enum UserRole {
    HR_MANAGER = 'HR_MANAGER',
    HR_ASSISTANT = 'HR_ASSISTANT',
    EMPLOYEE = 'EMPLOYEE',
  }
  
  export enum UserStatus {
    ACTIVE = 'ACTIVE',
    INACTIVE = 'INACTIVE',
    LOCKED = 'LOCKED',
  }
  
  export interface User {
    userId: string;
    email: string;
    role: UserRole;
    status: UserStatus;
    createdDate: string;
    lastLogin?: string;
    employee?: Employee;
  }
  
  export interface LoginCredentials {
    email: string;
    password: string;
    rememberMe?: boolean;
  }
  
  export interface AuthResponse {
    token: string;
    refreshToken?: string;
    user: User;
    expiresIn: number;
  }
  
  export interface ForgotPasswordRequest {
    email: string;
  }
  
  export interface ResetPasswordRequest {
    token: string;
    newPassword: string;
    confirmPassword: string;
  }
  
  // ============================================================================
  // EMPLOYEE TYPES
  // ============================================================================
  
  export enum EmploymentStatus {
    ACTIVE = 'ACTIVE',
    RESIGNED = 'RESIGNED',
    TERMINATED = 'TERMINATED',
    ON_LEAVE = 'ON_LEAVE',
  }
  
  export enum Gender {
    MALE = 'MALE',
    FEMALE = 'FEMALE',
    OTHER = 'OTHER',
  }
  
  export interface Employee {
    employeeId: string;
    userId: string;
    firstName: string;
    lastName: string;
    nicNumber: string;
    dateOfBirth: string;
    gender: Gender;
    address: string;
    phone: string;
    department: string;
    designation: string;
    joiningDate: string;
    employmentStatus: EmploymentStatus;
    profileImage?: string;
    emergencyContact?: EmergencyContact;
  }
  
  export interface EmergencyContact {
    name: string;
    relationship: string;
    phone: string;
    email?: string;
  }
  
  export interface EmployeeUpdateRequest {
    address?: string;
    phone?: string;
    emergencyContact?: EmergencyContact;
  }
  
  // ============================================================================
  // RECRUITMENT TYPES
  // ============================================================================
  
  export enum VacancyStatus {
    OPEN = 'OPEN',
    CLOSED = 'CLOSED',
    DRAFT = 'DRAFT',
  }
  
  export interface JobVacancy {
    vacancyId: string;
    jobTitle: string;
    description: string;
    requirements: string;
    location: string;
    salaryRange: string;
    postingDate: string;
    closingDate: string;
    status: VacancyStatus;
    createdBy: string;
    department: string;
    employmentType?: string;
    applicationCount?: number;
  }
  
  export interface CreateVacancyRequest {
    jobTitle: string;
    description: string;
    requirements: string;
    location: string;
    salaryRange: string;
    closingDate: string;
    department: string;
    employmentType: string;
    filteringCriteria?: CVFilteringCriteria;
  }
  
  export enum ApplicationStatus {
    PENDING = 'PENDING',
    QUALIFIED = 'QUALIFIED',
    NOT_QUALIFIED = 'NOT_QUALIFIED',
    REVIEW_REQUIRED = 'REVIEW_REQUIRED',
    SHORTLISTED = 'SHORTLISTED',
    REJECTED = 'REJECTED',
    SELECTED = 'SELECTED',
    INTERVIEW_SCHEDULED = 'INTERVIEW_SCHEDULED',
  }
  
  export interface JobApplication {
    applicationId: string;
    vacancyId: string;
    vacancy?: JobVacancy;
    candidateName: string;
    candidateEmail: string;
    candidatePhone: string;
    cvFilePath: string;
    coverLetter: string;
    applicationDate: string;
    aiScore: number;
    status: ApplicationStatus;
    extractedData?: ExtractedCVData;
    interviews?: Interview[];
  }
  
  export interface ApplyJobRequest {
    vacancyId: string;
    candidateName: string;
    candidateEmail: string;
    candidatePhone: string;
    coverLetter: string;
    cvFile: File;
  }
  
  export interface CVFilteringCriteria {
    criteriaId?: string;
    vacancyId: string;
    requiredSkills: string[];
    minExperienceYears: number;
    educationLevel: string;
    keywords: string[];
    certifications: string[];
  }
  
  export interface ExtractedCVData {
    name: string;
    email: string;
    phone: string;
    experienceYears: number;
    skills: string[];
    education: string;
    certifications: string[];
    summary?: string;
  }
  
  export interface CriteriaMatch {
    experience: boolean;
    skills: boolean;
    education: boolean;
    keywords: boolean;
    certifications: boolean;
  }
  
  export interface CVAnalysisResult {
    score: number;
    status: ApplicationStatus;
    extractedData: ExtractedCVData;
    criteriaMatch: CriteriaMatch;
  }
  
  // ============================================================================
  // INTERVIEW TYPES
  // ============================================================================
  
  export enum InterviewStatus {
    SCHEDULED = 'SCHEDULED',
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED',
    RESCHEDULED = 'RESCHEDULED',
  }
  
  export enum InterviewDecision {
    SELECT = 'SELECT',
    REJECT = 'REJECT',
    HOLD = 'HOLD',
    NEXT_ROUND = 'NEXT_ROUND',
  }
  
  export interface Interview {
    interviewId: string;
    applicationId: string;
    application?: JobApplication;
    roundNumber: number;
    interviewTitle: string;
    interviewDate: string;
    meetingLink: string;
    panelMembers: string[]; // User IDs
    panelMemberDetails?: User[];
    status: InterviewStatus;
    feedback?: InterviewFeedback[];
  }
  
  export interface CreateInterviewRequest {
    applicationId: string;
    roundNumber: number;
    interviewTitle: string;
    interviewDate: string;
    meetingLink: string;
    panelMembers: string[];
  }
  
  export interface InterviewFeedback {
    feedbackId: string;
    interviewId: string;
    panelMemberId: string;
    panelMemberName?: string;
    notes: string;
    rating: number; // 1-5
    recommendation: InterviewDecision;
    createdDate: string;
  }
  
  export interface SubmitFeedbackRequest {
    interviewId: string;
    notes: string;
    rating: number;
    recommendation: InterviewDecision;
  }
  
  // ============================================================================
  // ATTENDANCE TYPES
  // ============================================================================
  
  export enum AttendanceStatus {
    PRESENT = 'PRESENT',
    ABSENT = 'ABSENT',
    HALF_DAY = 'HALF_DAY',
    ON_LEAVE = 'ON_LEAVE',
    HOLIDAY = 'HOLIDAY',
  }
  
  export interface Attendance {
    attendanceId: string;
    employeeId: string;
    employee?: Employee;
    date: string;
    status: AttendanceStatus;
    recordedBy: string;
    recordedDate: string;
    notes?: string;
  }
  
  export interface AttendanceEntryRequest {
    employeeId: string;
    date: string;
    status: AttendanceStatus;
    notes?: string;
  }
  
  export interface BulkAttendanceRequest {
    date: string;
    entries: {
      employeeId: string;
      status: AttendanceStatus;
    }[];
  }
  
  export interface AttendanceSummary {
    employeeId: string;
    employeeName: string;
    month: string;
    year: number;
    totalDays: number;
    presentDays: number;
    absentDays: number;
    halfDays: number;
    leaveDays: number;
    attendancePercentage: number;
  }
  
  // ============================================================================
  // LEAVE TYPES
  // ============================================================================
  
  export enum LeaveRequestStatus {
    PENDING = 'PENDING',
    APPROVED = 'APPROVED',
    REJECTED = 'REJECTED',
    CANCELLED = 'CANCELLED',
  }
  
  export interface LeaveType {
    leaveTypeId: string;
    typeName: string;
    annualQuota: number;
    carryForwardAllowed: boolean;
    description: string;
    requiresApproval: boolean;
    maxConsecutiveDays?: number;
    minNoticeperiodDays?: number;
  }
  
  export interface LeaveBalance {
    balanceId: string;
    employeeId: string;
    leaveTypeId: string;
    leaveType?: LeaveType;
    year: number;
    totalAllocated: number;
    used: number;
    balance: number;
    carriedForward?: number;
  }
  
  export interface LeaveRequest {
    requestId: string;
    employeeId: string;
    employee?: Employee;
    leaveTypeId: string;
    leaveType?: LeaveType;
    fromDate: string;
    toDate: string;
    numberOfDays: number;
    reason: string;
    status: LeaveRequestStatus;
    appliedDate: string;
    approvedBy?: string;
    approver?: User;
    approvalDate?: string;
    comments?: string;
    isHalfDay: boolean;
  }
  
  export interface CreateLeaveRequest {
    leaveTypeId: string;
    fromDate: string;
    toDate: string;
    numberOfDays: number;
    reason: string;
    isHalfDay: boolean;
  }
  
  export interface LeaveApprovalRequest {
    requestId: string;
    status: LeaveRequestStatus.APPROVED | LeaveRequestStatus.REJECTED;
    comments?: string;
  }
  
  // ============================================================================
  // PAYROLL TYPES
  // ============================================================================
  
  export enum PayrollStatus {
    DRAFT = 'DRAFT',
    FINALIZED = 'FINALIZED',
    PAID = 'PAID',
  }
  
  export interface SalaryComponent {
    name: string;
    amount: number;
    type: 'ALLOWANCE' | 'DEDUCTION';
  }
  
  export interface SalaryConfiguration {
    salaryConfigId: string;
    employeeId: string;
    employee?: Employee;
    basicSalary: number;
    effectiveDate: string;
    allowances: SalaryComponent[];
    deductions: SalaryComponent[];
    epfEmployee?: number;
    epfEmployer?: number;
    etfEmployer?: number;
  }
  
  export interface CreateSalaryConfigRequest {
    employeeId: string;
    basicSalary: number;
    effectiveDate: string;
    allowances: SalaryComponent[];
    deductions: SalaryComponent[];
  }
  
  export interface Overtime {
    overtimeId: string;
    employeeId: string;
    employee?: Employee;
    month: number;
    year: number;
    hours: number;
    hourlyRate: number;
    totalAmount: number;
  }
  
  export interface OvertimeEntryRequest {
    employeeId: string;
    month: number;
    year: number;
    hours: number;
    hourlyRate: number;
  }
  
  export interface Payroll {
    payrollId: string;
    employeeId: string;
    employee?: Employee;
    month: number;
    year: number;
    basicSalary: number;
    allowances: SalaryComponent[];
    overtimeAmount: number;
    grossSalary: number;
    deductions: SalaryComponent[];
    epfEmployee: number;
    epfEmployer: number;
    etfEmployer: number;
    taxAmount: number;
    attendanceDeduction: number;
    totalDeductions: number;
    netSalary: number;
    processedDate: string;
    status: PayrollStatus;
  }
  
  export interface ProcessPayrollRequest {
    month: number;
    year: number;
    employeeIds?: string[]; // If empty, process for all
  }
  
  export interface PayrollSummary {
    month: number;
    year: number;
    totalEmployees: number;
    totalGrossSalary: number;
    totalDeductions: number;
    totalNetSalary: number;
    totalEpfEmployee: number;
    totalEpfEmployer: number;
    totalEtfEmployer: number;
    status: PayrollStatus;
  }
  
  // ============================================================================
  // REPORT TYPES
  // ============================================================================
  
  export enum ReportType {
    ATTENDANCE = 'ATTENDANCE',
    LEAVE = 'LEAVE',
    PAYROLL = 'PAYROLL',
    RECRUITMENT = 'RECRUITMENT',
    AUDIT = 'AUDIT',
    EMPLOYEE = 'EMPLOYEE',
  }
  
  export enum ExportFormat {
    PDF = 'PDF',
    EXCEL = 'EXCEL',
    CSV = 'CSV',
  }
  
  export interface ReportFilter {
    reportType: ReportType;
    startDate?: string;
    endDate?: string;
    employeeIds?: string[];
    departmentIds?: string[];
    status?: string;
    additionalParams?: Record<string, any>;
  }
  
  export interface ReportData {
    reportId: string;
    reportType: ReportType;
    generatedDate: string;
    generatedBy: string;
    filters: ReportFilter;
    data: any;
    summary?: Record<string, any>;
  }
  
  // ============================================================================
  // AUDIT TYPES
  // ============================================================================
  
  export enum AuditAction {
    CREATE = 'CREATE',
    UPDATE = 'UPDATE',
    DELETE = 'DELETE',
    VIEW = 'VIEW',
    LOGIN = 'LOGIN',
    LOGOUT = 'LOGOUT',
    APPROVE = 'APPROVE',
    REJECT = 'REJECT',
  }
  
  export interface AuditLog {
    logId: string;
    userId: string;
    user?: User;
    action: AuditAction;
    entityType: string;
    entityId: string;
    oldValue?: any;
    newValue?: any;
    timestamp: string;
    ipAddress: string;
    userAgent?: string;
    description?: string;
  }
  
  export interface AuditFilter {
    startDate?: string;
    endDate?: string;
    userId?: string;
    action?: AuditAction;
    entityType?: string;
  }
  
  // ============================================================================
  // DASHBOARD TYPES
  // ============================================================================
  
  export interface DashboardMetrics {
    totalEmployees: number;
    activeEmployees: number;
    activeVacancies: number;
    pendingLeaveRequests: number;
    todayAttendance: {
      present: number;
      absent: number;
      onLeave: number;
      percentage: number;
    };
    monthlyPayroll?: {
      month: number;
      year: number;
      totalAmount: number;
      status: PayrollStatus;
    };
    recentActivities: ActivityItem[];
  }
  
  export interface ActivityItem {
    id: string;
    type: string;
    description: string;
    timestamp: string;
    user: string;
    icon?: string;
  }
  
  export interface ChartData {
    name: string;
    value: number;
    [key: string]: any;
  }
  
  // ============================================================================
  // NOTIFICATION TYPES
  // ============================================================================
  
  export enum NotificationType {
    INFO = 'INFO',
    SUCCESS = 'SUCCESS',
    WARNING = 'WARNING',
    ERROR = 'ERROR',
  }
  
  // Re-export NotificationType from uiSlice to ensure consistency without name collision
  export { NotificationType as UISliceNotificationType } from '@/store/slices/uiSlice';
  
  // ============================================================================
  // COMMON TYPES
  // ============================================================================
  
  export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message?: string;
    errors?: string[];
    timestamp: string;
  }
  
  export interface PaginatedResponse<T> {
    content: T[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
    first: boolean;
    last: boolean;
  }
  
  export interface PaginationParams {
    page: number;
    size: number;
    sort?: string;
    direction?: 'ASC' | 'DESC';
  }
  
  export interface SelectOption {
    value: string;
    label: string;
    disabled?: boolean;
  }
  
  export interface FileUploadResponse {
    fileId: string;
    fileName: string;
    fileUrl: string;
    fileSize: number;
    uploadDate: string;
  }
  
  // ============================================================================
  // FORM TYPES
  // ============================================================================
  
  export interface ValidationError {
    field: string;
    message: string;
  }
  
  export interface FormState {
    isSubmitting: boolean;
    errors: ValidationError[];
    isDirty: boolean;
    isValid: boolean;
  }
  
  // ============================================================================
  // PERMISSION TYPES
  // ============================================================================
  
  export enum Permission {
    // Employee Management
    VIEW_EMPLOYEES = 'VIEW_EMPLOYEES',
    CREATE_EMPLOYEE = 'CREATE_EMPLOYEE',
    UPDATE_EMPLOYEE = 'UPDATE_EMPLOYEE',
    DELETE_EMPLOYEE = 'DELETE_EMPLOYEE',
    
    // Recruitment
    VIEW_VACANCIES = 'VIEW_VACANCIES',
    CREATE_VACANCY = 'CREATE_VACANCY',
    UPDATE_VACANCY = 'UPDATE_VACANCY',
    DELETE_VACANCY = 'DELETE_VACANCY',
    VIEW_APPLICATIONS = 'VIEW_APPLICATIONS',
    REVIEW_APPLICATIONS = 'REVIEW_APPLICATIONS',
    MANAGE_INTERVIEWS = 'MANAGE_INTERVIEWS',
    
    // Attendance
    VIEW_ATTENDANCE = 'VIEW_ATTENDANCE',
    MARK_ATTENDANCE = 'MARK_ATTENDANCE',
    EDIT_ATTENDANCE = 'EDIT_ATTENDANCE',
    
    // Leave
    VIEW_LEAVE = 'VIEW_LEAVE',
    APPLY_LEAVE = 'APPLY_LEAVE',
    APPROVE_LEAVE = 'APPROVE_LEAVE',
    MANAGE_LEAVE_TYPES = 'MANAGE_LEAVE_TYPES',
    
    // Payroll
    VIEW_PAYROLL = 'VIEW_PAYROLL',
    PROCESS_PAYROLL = 'PROCESS_PAYROLL',
    VIEW_OWN_PAYSLIP = 'VIEW_OWN_PAYSLIP',
    CONFIGURE_SALARY = 'CONFIGURE_SALARY',
    
    // Reports
    VIEW_REPORTS = 'VIEW_REPORTS',
    EXPORT_REPORTS = 'EXPORT_REPORTS',
    
    // Audit
    VIEW_AUDIT_LOGS = 'VIEW_AUDIT_LOGS',
    
    // Settings
    MANAGE_SETTINGS = 'MANAGE_SETTINGS',
    MANAGE_USERS = 'MANAGE_USERS',
  }
  
  export type PermissionMap = {
    [key in UserRole]: Permission[];
  };

