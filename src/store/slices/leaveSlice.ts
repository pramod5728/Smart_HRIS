// File: src/store/slices/leaveSlice.ts

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { LeaveRequest, LeaveBalance, LeaveType } from '@/types';
import { leaveService } from '@/services/leave.service';

interface LeaveState {
  requests: LeaveRequest[];
  balances: LeaveBalance[];
  leaveTypes: LeaveType[];
  isLoading: boolean;
  error: string | null;
}

const initialState: LeaveState = {
  requests: [],
  balances: [],
  leaveTypes: [],
  isLoading: false,
  error: null,
};

export const fetchLeaveRequests = createAsyncThunk(
  'leave/fetchRequests',
  async (employeeId?: string) => {
    return await leaveService.getLeaveRequests(employeeId);
  }
);

export const fetchLeaveBalance = createAsyncThunk(
  'leave/fetchBalance',
  async (employeeId: string) => {
    return await leaveService.getLeaveBalance(employeeId);
  }
);

export const fetchLeaveTypes = createAsyncThunk(
  'leave/fetchTypes',
  async () => {
    return await leaveService.getLeaveTypes();
  }
);

const leaveSlice = createSlice({
  name: 'leave',
  initialState,
  reducers: {
    clearLeaveData: (state) => {
      state.requests = [];
      state.balances = [];
    },
  },
  extraReducers: (builder) => {
    // Fetch requests
    builder.addCase(fetchLeaveRequests.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(fetchLeaveRequests.fulfilled, (state, action: PayloadAction<LeaveRequest[]>) => {
      state.isLoading = false;
      state.requests = action.payload;
    });
    builder.addCase(fetchLeaveRequests.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message || 'Failed to fetch leave requests';
    });
    
    // Fetch balance
    builder.addCase(fetchLeaveBalance.fulfilled, (state, action: PayloadAction<LeaveBalance[]>) => {
      state.balances = action.payload;
    });
    
    // Fetch types
    builder.addCase(fetchLeaveTypes.fulfilled, (state, action: PayloadAction<LeaveType[]>) => {
      state.leaveTypes = action.payload;
    });
  },
});

export const { clearLeaveData } = leaveSlice.actions;
export default leaveSlice.reducer;