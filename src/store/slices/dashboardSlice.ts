// File: src/store/slices/dashboardSlice.ts

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { DashboardMetrics } from '@/types';
import { dashboardService } from '@/services/dashboard.service';

interface DashboardState {
  metrics: DashboardMetrics | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  metrics: null,
  isLoading: false,
  error: null,
};

export const fetchDashboardMetrics = createAsyncThunk(
  'dashboard/fetchMetrics',
  async () => {
    return await dashboardService.getMetrics();
  }
);

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    clearDashboard: (state) => {
      state.metrics = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchDashboardMetrics.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(fetchDashboardMetrics.fulfilled, (state, action) => {
      state.isLoading = false;
      state.metrics = action.payload;
    });
    builder.addCase(fetchDashboardMetrics.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message || 'Failed to fetch dashboard metrics';
    });
  },
});

export const { clearDashboard } = dashboardSlice.actions;
export default dashboardSlice.reducer;