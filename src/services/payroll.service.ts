// File: src/services/payroll.service.ts

import apiClient from './apiClient';
import { API_ENDPOINTS } from '@/lib/constants';
import {
  SalaryConfiguration,
  CreateSalaryConfigRequest,
  Overtime,
  OvertimeEntryRequest,
  Payroll,
  ProcessPayrollRequest,
  PayrollSummary,
} from '@/types';

class PayrollService {
  // Salary Configuration
  async getSalaryConfig(employeeId: string): Promise<SalaryConfiguration> {
    return await apiClient.get<SalaryConfiguration>(
      API_ENDPOINTS.SALARY_CONFIG.BY_EMPLOYEE(employeeId)
    );
  }

  async createSalaryConfig(config: CreateSalaryConfigRequest): Promise<SalaryConfiguration> {
    return await apiClient.post<SalaryConfiguration>(
      API_ENDPOINTS.SALARY_CONFIG.BASE,
      config
    );
  }

  async updateSalaryConfig(
    id: string,
    config: Partial<SalaryConfiguration>
  ): Promise<SalaryConfiguration> {
    return await apiClient.put<SalaryConfiguration>(
      `${API_ENDPOINTS.SALARY_CONFIG.BASE}/${id}`,
      config
    );
  }

  // Overtime
  async getOvertime(employeeId: string, month: number, year: number): Promise<Overtime[]> {
    return await apiClient.get<Overtime[]>(
      API_ENDPOINTS.OVERTIME.BY_EMPLOYEE(employeeId),
      { params: { month, year } }
    );
  }

  async createOvertime(overtime: OvertimeEntryRequest): Promise<Overtime> {
    return await apiClient.post<Overtime>(
      API_ENDPOINTS.OVERTIME.BASE,
      overtime
    );
  }

  async updateOvertime(id: string, overtime: Partial<Overtime>): Promise<Overtime> {
    return await apiClient.put<Overtime>(
      `${API_ENDPOINTS.OVERTIME.BASE}/${id}`,
      overtime
    );
  }

  async deleteOvertime(id: string): Promise<void> {
    await apiClient.delete(`${API_ENDPOINTS.OVERTIME.BASE}/${id}`);
  }

  // Payroll
  async getPayrolls(params: { month: number; year: number; employeeId?: string }): Promise<Payroll[]> {
    if (params.employeeId) {
      return await apiClient.get<Payroll[]>(
        API_ENDPOINTS.PAYROLL.BY_EMPLOYEE(params.employeeId),
        { params: { month: params.month, year: params.year } }
      );
    }
    return await apiClient.get<Payroll[]>(API_ENDPOINTS.PAYROLL.BASE, { params });
  }

  async getPayrollById(id: string): Promise<Payroll> {
    return await apiClient.get<Payroll>(API_ENDPOINTS.PAYROLL.BY_ID(id));
  }

  async processPayroll(request: ProcessPayrollRequest): Promise<Payroll[]> {
    return await apiClient.post<Payroll[]>(
      API_ENDPOINTS.PAYROLL.PROCESS,
      request
    );
  }

  async getPayrollSummary(month: number, year: number): Promise<PayrollSummary> {
    return await apiClient.get<PayrollSummary>(
      API_ENDPOINTS.PAYROLL.SUMMARY,
      { params: { month, year } }
    );
  }

  async downloadPayslip(payrollId: string, employeeName: string): Promise<void> {
    await apiClient.downloadFile(
      API_ENDPOINTS.PAYROLL.PAYSLIP(payrollId),
      `Payslip_${employeeName}.pdf`
    );
  }
}

export const payrollService = new PayrollService();