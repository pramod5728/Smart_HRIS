// File: src/services/report.service.ts

import apiClient from './apiClient';
import { API_ENDPOINTS } from '@/lib/constants';
import { ReportFilter, ReportData, ExportFormat } from '@/types';

class ReportService {
  async generateReport(filter: ReportFilter): Promise<ReportData> {
    return await apiClient.post<ReportData>(
      API_ENDPOINTS.REPORTS.GENERATE,
      filter
    );
  }

  async exportReport(
    filter: ReportFilter,
    format: ExportFormat,
    filename: string
  ): Promise<void> {
    await apiClient.downloadFile(
      API_ENDPOINTS.REPORTS.EXPORT,
      `${filename}.${format.toLowerCase()}`,
      {
        params: { ...filter, format },
      }
    );
  }
}

export const reportService = new ReportService();