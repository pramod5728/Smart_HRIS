// File: src/store/slices/payrollSlice.ts

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Payroll, PayrollSummary } from '@/types';
import { payrollService } from '@/services/payroll.service';

interface PayrollState {
  payrolls: Payroll[];
  summary: PayrollSummary | null;
  currentPayroll: Payroll | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: PayrollState = {
  payrolls: [],
  summary: null,
  currentPayroll: null,
  isLoading: false,
  error: null,
};

export const fetchPayrolls = createAsyncThunk(
  'payroll/fetchAll',
  async (params: { month: number; year: number }) => {
    return await payrollService.getPayrolls(params);
  }
);

const payrollSlice = createSlice({
  name: 'payroll',
  initialState,
  reducers: {
    clearPayrollData: (state) => {
      state.payrolls = [];
      state.summary = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchPayrolls.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(fetchPayrolls.fulfilled, (state, action) => {
      state.isLoading = false;
      state.payrolls = action.payload;
    });
    builder.addCase(fetchPayrolls.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message || 'Failed to fetch payroll data';
    });
  },
});

export const { clearPayrollData } = payrollSlice.actions;
export default payrollSlice.reducer;