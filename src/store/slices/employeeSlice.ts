// File: src/store/slices/employeeSlice.ts

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Employee, PaginatedResponse } from '@/types';
import { employeeService } from '@/services/employee.service';

interface EmployeeState {
  employees: Employee[];
  currentEmployee: Employee | null;
  totalElements: number;
  totalPages: number;
  currentPage: number;
  isLoading: boolean;
  error: string | null;
}

const initialState: EmployeeState = {
  employees: [],
  currentEmployee: null,
  totalElements: 0,
  totalPages: 0,
  currentPage: 0,
  isLoading: false,
  error: null,
};

export const fetchEmployees = createAsyncThunk(
  'employee/fetchAll',
  async (params: { page: number; size: number; search?: string }) => {
    const response = await employeeService.getAll(params);
    return response;
  }
);

export const fetchEmployeeById = createAsyncThunk(
  'employee/fetchById',
  async (id: string) => {
    const response = await employeeService.getById(id);
    return response;
  }
);

const employeeSlice = createSlice({
  name: 'employee',
  initialState,
  reducers: {
    clearCurrentEmployee: (state) => {
      state.currentEmployee = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch employees
    builder.addCase(fetchEmployees.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(
      fetchEmployees.fulfilled,
      (state, action: PayloadAction<PaginatedResponse<Employee>>) => {
        state.isLoading = false;
        state.employees = action.payload.content;
        state.totalElements = action.payload.totalElements;
        state.totalPages = action.payload.totalPages;
        state.currentPage = action.payload.number;
      }
    );
    builder.addCase(fetchEmployees.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message || 'Failed to fetch employees';
    });
    
    // Fetch employee by ID
    builder.addCase(fetchEmployeeById.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(
      fetchEmployeeById.fulfilled,
      (state, action: PayloadAction<Employee>) => {
        state.isLoading = false;
        state.currentEmployee = action.payload;
      }
    );
    builder.addCase(fetchEmployeeById.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message || 'Failed to fetch employee';
    });
  },
});

export const { clearCurrentEmployee, clearError } = employeeSlice.actions;
export default employeeSlice.reducer;