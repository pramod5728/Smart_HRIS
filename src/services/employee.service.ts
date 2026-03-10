// File: src/services/employee.service.ts

import apiClient from './apiClient';
import { API_ENDPOINTS } from '@/lib/constants';
import {
  Employee,
  PaginatedResponse,
  PaginationParams,
  EmployeeUpdateRequest,
} from '@/types';

class EmployeeService {
  async getAll(params: PaginationParams & { search?: string }): Promise<PaginatedResponse<Employee>> {
    return await apiClient.get<PaginatedResponse<Employee>>(
      API_ENDPOINTS.EMPLOYEES.BASE,
      { params }
    );
  }

  async getById(id: string): Promise<Employee> {
    return await apiClient.get<Employee>(API_ENDPOINTS.EMPLOYEES.BY_ID(id));
  }

  async create(employee: Partial<Employee>): Promise<Employee> {
    return await apiClient.post<Employee>(API_ENDPOINTS.EMPLOYEES.BASE, employee);
  }

  async update(id: string, employee: Partial<Employee>): Promise<Employee> {
    return await apiClient.put<Employee>(
      API_ENDPOINTS.EMPLOYEES.BY_ID(id),
      employee
    );
  }

  async delete(id: string): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.EMPLOYEES.BY_ID(id));
  }

  async updateProfile(request: EmployeeUpdateRequest): Promise<Employee> {
    return await apiClient.put<Employee>(
      API_ENDPOINTS.USERS.UPDATE_PROFILE,
      request
    );
  }

  async search(query: string): Promise<Employee[]> {
    return await apiClient.get<Employee[]>(API_ENDPOINTS.EMPLOYEES.SEARCH, {
      params: { q: query },
    });
  }

  async getByDepartment(department: string): Promise<Employee[]> {
    return await apiClient.get<Employee[]>(
      API_ENDPOINTS.EMPLOYEES.BY_DEPARTMENT(department)
    );
  }
}

export const employeeService = new EmployeeService();