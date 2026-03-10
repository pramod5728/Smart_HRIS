// File: src/services/leave.service.ts

import apiClient from './apiClient';
import { API_ENDPOINTS } from '@/lib/constants';
import {
  LeaveType,
  LeaveBalance,
  LeaveRequest,
  CreateLeaveRequest,
  LeaveApprovalRequest,
} from '@/types';

class LeaveService {
  // Leave Types
  async getLeaveTypes(): Promise<LeaveType[]> {
    return await apiClient.get<LeaveType[]>(API_ENDPOINTS.LEAVE_TYPES.BASE);
  }

  async getLeaveTypeById(id: string): Promise<LeaveType> {
    return await apiClient.get<LeaveType>(API_ENDPOINTS.LEAVE_TYPES.BY_ID(id));
  }

  async createLeaveType(leaveType: Partial<LeaveType>): Promise<LeaveType> {
    return await apiClient.post<LeaveType>(
      API_ENDPOINTS.LEAVE_TYPES.BASE,
      leaveType
    );
  }

  async updateLeaveType(id: string, leaveType: Partial<LeaveType>): Promise<LeaveType> {
    return await apiClient.put<LeaveType>(
      API_ENDPOINTS.LEAVE_TYPES.BY_ID(id),
      leaveType
    );
  }

  async deleteLeaveType(id: string): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.LEAVE_TYPES.BY_ID(id));
  }

  // Leave Balance
  async getLeaveBalance(employeeId: string): Promise<LeaveBalance[]> {
    return await apiClient.get<LeaveBalance[]>(
      API_ENDPOINTS.LEAVE_BALANCE.BY_EMPLOYEE(employeeId)
    );
  }

  // Leave Requests
  async getLeaveRequests(employeeId?: string): Promise<LeaveRequest[]> {
    if (employeeId) {
      return await apiClient.get<LeaveRequest[]>(
        API_ENDPOINTS.LEAVE_REQUESTS.BY_EMPLOYEE(employeeId)
      );
    }
    return await apiClient.get<LeaveRequest[]>(API_ENDPOINTS.LEAVE_REQUESTS.BASE);
  }

  async getPendingLeaveRequests(): Promise<LeaveRequest[]> {
    return await apiClient.get<LeaveRequest[]>(
      API_ENDPOINTS.LEAVE_REQUESTS.PENDING
    );
  }

  async getLeaveRequestById(id: string): Promise<LeaveRequest> {
    return await apiClient.get<LeaveRequest>(
      API_ENDPOINTS.LEAVE_REQUESTS.BY_ID(id)
    );
  }

  async createLeaveRequest(request: CreateLeaveRequest): Promise<LeaveRequest> {
    return await apiClient.post<LeaveRequest>(
      API_ENDPOINTS.LEAVE_REQUESTS.BASE,
      request
    );
  }

  async approveLeaveRequest(approval: LeaveApprovalRequest): Promise<LeaveRequest> {
    return await apiClient.post<LeaveRequest>(
      API_ENDPOINTS.LEAVE_REQUESTS.APPROVE(approval.requestId),
      { comments: approval.comments }
    );
  }

  async rejectLeaveRequest(approval: LeaveApprovalRequest): Promise<LeaveRequest> {
    return await apiClient.post<LeaveRequest>(
      API_ENDPOINTS.LEAVE_REQUESTS.REJECT(approval.requestId),
      { comments: approval.comments }
    );
  }

  async deleteLeaveRequest(id: string): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.LEAVE_REQUESTS.BY_ID(id));
  }
}

export const leaveService = new LeaveService();