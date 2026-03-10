// File: src/services/dashboard.service.ts

import apiClient from './apiClient';
import { API_ENDPOINTS } from '@/lib/constants';
import { DashboardMetrics } from '@/types';

class DashboardService {
  async getMetrics(): Promise<DashboardMetrics> {
    return await apiClient.get<DashboardMetrics>(API_ENDPOINTS.REPORTS.DASHBOARD);
  }
}

export const dashboardService = new DashboardService();