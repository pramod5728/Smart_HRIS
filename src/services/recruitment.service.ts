// File: src/services/recruitment.service.ts

import apiClient from './apiClient';
import { API_ENDPOINTS } from '@/lib/constants';
import {
  JobVacancy,
  CreateVacancyRequest,
  JobApplication,
  ApplyJobRequest,
  Interview,
  CreateInterviewRequest,
  InterviewFeedback,
  SubmitFeedbackRequest,
  CVFilteringCriteria,
} from '@/types';

class RecruitmentService {
  // Vacancies
  async getVacancies(): Promise<JobVacancy[]> {
    return await apiClient.get<JobVacancy[]>(API_ENDPOINTS.VACANCIES.BASE);
  }

  async getActiveVacancies(): Promise<JobVacancy[]> {
    return await apiClient.get<JobVacancy[]>(API_ENDPOINTS.VACANCIES.ACTIVE);
  }

  async getPublicVacancies(): Promise<JobVacancy[]> {
    return await apiClient.get<JobVacancy[]>(
      API_ENDPOINTS.VACANCIES.PUBLIC,
      { requiresAuth: false }
    );
  }

  async getVacancyById(id: string): Promise<JobVacancy> {
    return await apiClient.get<JobVacancy>(API_ENDPOINTS.VACANCIES.BY_ID(id));
  }

  async createVacancy(vacancy: CreateVacancyRequest): Promise<JobVacancy> {
    return await apiClient.post<JobVacancy>(
      API_ENDPOINTS.VACANCIES.BASE,
      vacancy
    );
  }

  async updateVacancy(id: string, vacancy: Partial<JobVacancy>): Promise<JobVacancy> {
    return await apiClient.put<JobVacancy>(
      API_ENDPOINTS.VACANCIES.BY_ID(id),
      vacancy
    );
  }

  async deleteVacancy(id: string): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.VACANCIES.BY_ID(id));
  }

  // Applications
  async getApplications(vacancyId?: string): Promise<JobApplication[]> {
    if (vacancyId) {
      return await apiClient.get<JobApplication[]>(
        API_ENDPOINTS.APPLICATIONS.BY_VACANCY(vacancyId)
      );
    }
    return await apiClient.get<JobApplication[]>(API_ENDPOINTS.APPLICATIONS.BASE);
  }

  async getApplicationById(id: string): Promise<JobApplication> {
    return await apiClient.get<JobApplication>(
      API_ENDPOINTS.APPLICATIONS.BY_ID(id)
    );
  }

  async applyForJob(application: ApplyJobRequest): Promise<JobApplication> {
    return await apiClient.uploadFile<JobApplication>(
      API_ENDPOINTS.APPLICATIONS.APPLY,
      application.cvFile,
      {
        vacancyId: application.vacancyId,
        candidateName: application.candidateName,
        candidateEmail: application.candidateEmail,
        candidatePhone: application.candidatePhone,
        coverLetter: application.coverLetter,
      },
      { requiresAuth: false }
    );
  }

  async shortlistApplication(id: string): Promise<JobApplication> {
    return await apiClient.post<JobApplication>(
      API_ENDPOINTS.APPLICATIONS.SHORTLIST(id)
    );
  }

  async rejectApplication(id: string, reason?: string): Promise<JobApplication> {
    return await apiClient.post<JobApplication>(
      API_ENDPOINTS.APPLICATIONS.REJECT(id),
      { reason }
    );
  }

  async filterApplications(vacancyId: string): Promise<JobApplication[]> {
    return await apiClient.post<JobApplication[]>(
      API_ENDPOINTS.APPLICATIONS.FILTER,
      { vacancyId }
    );
  }

  // Interviews
  async getInterviews(applicationId?: string): Promise<Interview[]> {
    if (applicationId) {
      return await apiClient.get<Interview[]>(
        API_ENDPOINTS.INTERVIEWS.BY_APPLICATION(applicationId)
      );
    }
    return await apiClient.get<Interview[]>(API_ENDPOINTS.INTERVIEWS.BASE);
  }

  async getInterviewById(id: string): Promise<Interview> {
    return await apiClient.get<Interview>(API_ENDPOINTS.INTERVIEWS.BY_ID(id));
  }

  async createInterview(interview: CreateInterviewRequest): Promise<Interview> {
    return await apiClient.post<Interview>(
      API_ENDPOINTS.INTERVIEWS.BASE,
      interview
    );
  }

  async updateInterview(id: string, interview: Partial<Interview>): Promise<Interview> {
    return await apiClient.put<Interview>(
      API_ENDPOINTS.INTERVIEWS.BY_ID(id),
      interview
    );
  }

  async deleteInterview(id: string): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.INTERVIEWS.BY_ID(id));
  }

  async submitFeedback(feedback: SubmitFeedbackRequest): Promise<InterviewFeedback> {
    return await apiClient.post<InterviewFeedback>(
      API_ENDPOINTS.INTERVIEWS.FEEDBACK(feedback.interviewId),
      feedback
    );
  }
}

export const recruitmentService = new RecruitmentService();