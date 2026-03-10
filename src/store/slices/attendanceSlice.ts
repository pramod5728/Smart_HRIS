// File: src/store/slices/attendanceSlice.ts

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Attendance, AttendanceSummary } from '@/types';
import { attendanceService } from '@/services/attendance.service';

interface AttendanceState {
  records: Attendance[];
  summary: AttendanceSummary | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: AttendanceState = {
  records: [],
  summary: null,
  isLoading: false,
  error: null,
};

export const fetchAttendance = createAsyncThunk(
  'attendance/fetch',
  async (params: { date?: string; employeeId?: string }) => {
    return await attendanceService.getAttendance(params);
  }
);

const attendanceSlice = createSlice({
  name: 'attendance',
  initialState,
  reducers: {
    clearAttendance: (state) => {
      state.records = [];
      state.summary = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAttendance.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(fetchAttendance.fulfilled, (state, action) => {
      state.isLoading = false;
      state.records = action.payload;
    });
    builder.addCase(fetchAttendance.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message || 'Failed to fetch attendance';
    });
  },
});

export const { clearAttendance } = attendanceSlice.actions;
export default attendanceSlice.reducer;