// File: src/services/audit.service.ts

import apiClient from './apiClient';
import { API_ENDPOINTS } from '@/lib/constants';
import { AuditLog, AuditFilter, PaginatedResponse } from '@/types';

class AuditService {
  async getAuditLogs(filter?: AuditFilter): Promise<PaginatedResponse<AuditLog>> {
    return await apiClient.get<PaginatedResponse<AuditLog>>(
      API_ENDPOINTS.AUDIT.BASE,
      { params: filter }
    );
  }

  async searchAuditLogs(filter: AuditFilter): Promise<AuditLog[]> {
    return await apiClient.post<AuditLog[]>(
      API_ENDPOINTS.AUDIT.SEARCH,
      filter
    );
  }
}

export const auditService = new AuditService();