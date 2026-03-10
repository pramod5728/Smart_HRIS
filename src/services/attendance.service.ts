// File: src/services/attendance.service.ts

import apiClient from './apiClient';
import { API_ENDPOINTS } from '@/lib/constants';
import {
  Attendance,
  AttendanceEntryRequest,
  BulkAttendanceRequest,
  AttendanceSummary,
} from '@/types';

class AttendanceService {
  async getAttendance(params: { date?: string; employeeId?: string }): Promise<Attendance[]> {
    if (params.date) {
      return await apiClient.get<Attendance[]>(
        API_ENDPOINTS.ATTENDANCE.BY_DATE(params.date)
      );
    }
    if (params.employeeId) {
      return await apiClient.get<Attendance[]>(
        API_ENDPOINTS.ATTENDANCE.BY_EMPLOYEE(params.employeeId)
      );
    }
    return await apiClient.get<Attendance[]>(API_ENDPOINTS.ATTENDANCE.BASE);
  }

  async markAttendance(request: AttendanceEntryRequest): Promise<Attendance> {
    return await apiClient.post<Attendance>(
      API_ENDPOINTS.ATTENDANCE.BASE,
      request
    );
  }

  async bulkMarkAttendance(request: BulkAttendanceRequest): Promise<Attendance[]> {
    return await apiClient.post<Attendance[]>(
      API_ENDPOINTS.ATTENDANCE.BULK,
      request
    );
  }

  async updateAttendance(id: string, request: AttendanceEntryRequest): Promise<Attendance> {
    return await apiClient.put<Attendance>(
      API_ENDPOINTS.ATTENDANCE.BY_ID(id),
      request
    );
  }

  async deleteAttendance(id: string): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.ATTENDANCE.BY_ID(id));
  }

  async getSummary(params: { 
    employeeId?: string; 
    month: number; 
    year: number 
  }): Promise<AttendanceSummary> {
    return await apiClient.get<AttendanceSummary>(
      API_ENDPOINTS.ATTENDANCE.SUMMARY,
      { params }
    );
  }
}

export const attendanceService = new AttendanceService();