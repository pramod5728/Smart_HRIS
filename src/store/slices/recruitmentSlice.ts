// File: src/store/slices/recruitmentSlice.ts

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { JobVacancy, JobApplication, Interview } from '@/types';
import { recruitmentService } from '@/services/recruitment.service';

interface RecruitmentState {
  vacancies: JobVacancy[];
  currentVacancy: JobVacancy | null;
  applications: JobApplication[];
  currentApplication: JobApplication | null;
  interviews: Interview[];
  isLoading: boolean;
  error: string | null;
}

const initialState: RecruitmentState = {
  vacancies: [],
  currentVacancy: null,
  applications: [],
  currentApplication: null,
  interviews: [],
  isLoading: false,
  error: null,
};

export const fetchVacancies = createAsyncThunk(
  'recruitment/fetchVacancies',
  async () => {
    return await recruitmentService.getVacancies();
  }
);

export const fetchApplications = createAsyncThunk(
  'recruitment/fetchApplications',
  async (vacancyId?: string) => {
    return await recruitmentService.getApplications(vacancyId);
  }
);

const recruitmentSlice = createSlice({
  name: 'recruitment',
  initialState,
  reducers: {
    clearCurrentVacancy: (state) => {
      state.currentVacancy = null;
    },
    clearCurrentApplication: (state) => {
      state.currentApplication = null;
    },
    setCurrentApplication: (state, action: PayloadAction<JobApplication>) => {
      state.currentApplication = action.payload;
    },
  },
  extraReducers: (builder) => {
    // Fetch vacancies
    builder.addCase(fetchVacancies.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(fetchVacancies.fulfilled, (state, action) => {
      state.isLoading = false;
      state.vacancies = action.payload;
    });
    builder.addCase(fetchVacancies.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message || 'Failed to fetch vacancies';
    });
    
    // Fetch applications
    builder.addCase(fetchApplications.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(fetchApplications.fulfilled, (state, action) => {
      state.isLoading = false;
      state.applications = action.payload;
    });
    builder.addCase(fetchApplications.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message || 'Failed to fetch applications';
    });
  },
});

export const { clearCurrentVacancy, clearCurrentApplication, setCurrentApplication } =
  recruitmentSlice.actions;
export default recruitmentSlice.reducer;