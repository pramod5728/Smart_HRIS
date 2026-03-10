import { API_CONFIG, STORAGE_KEYS, ERROR_MESSAGES } from '@/lib/constants';
import { ApiResponse } from '@/types';

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

interface RequestConfig extends RequestInit {
  params?: Record<string, any>;
  requiresAuth?: boolean;
}

interface ApiError {
  message: string;
  status: number;
  errors?: string[];
}

// ============================================================================
// TOKEN MANAGEMENT
// ============================================================================

class TokenManager {
  private static getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  }

  private static setToken(token: string): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  }

  private static removeToken(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER_DATA);
  }

  static getAuthHeader(): Record<string, string> {
    const token = this.getToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  static clearAuth(): void {
    this.removeToken();
  }
}

// ============================================================================
// API CLIENT CLASS
// ============================================================================

class ApiClient {
  private baseURL: string;
  private timeout: number;

  constructor() {
    this.baseURL = API_CONFIG.BASE_URL;
    this.timeout = API_CONFIG.TIMEOUT;
  }

  /**
   * Build URL with query parameters
   */
  private buildURL(endpoint: string, params?: Record<string, any>): string {
    const url = new URL(`${this.baseURL}${endpoint}`);
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }
    
    return url.toString();
  }

  /**
   * Handle API errors
   */
  private handleError(error: any, status?: number): never {
    // Network error
    if (!status) {
      throw {
        message: ERROR_MESSAGES.NETWORK_ERROR,
        status: 0,
      } as ApiError;
    }

    // Authentication error
    if (status === 401) {
      TokenManager.clearAuth();
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
      throw {
        message: ERROR_MESSAGES.UNAUTHORIZED,
        status: 401,
      } as ApiError;
    }

    // Authorization error
    if (status === 403) {
      throw {
        message: ERROR_MESSAGES.FORBIDDEN,
        status: 403,
      } as ApiError;
    }

    // Not found
    if (status === 404) {
      throw {
        message: ERROR_MESSAGES.NOT_FOUND,
        status: 404,
      } as ApiError;
    }

    // Validation error
    if (status === 400) {
      throw {
        message: error.message || ERROR_MESSAGES.VALIDATION_ERROR,
        status: 400,
        errors: error.errors,
      } as ApiError;
    }

    // Server error
    throw {
      message: error.message || ERROR_MESSAGES.SERVER_ERROR,
      status: status || 500,
      errors: error.errors,
    } as ApiError;
  }

  /**
   * Make HTTP request
   */
  private async request<T>(
    endpoint: string,
    config: RequestConfig = {}
  ): Promise<T> {
    const {
      params,
      requiresAuth = true,
      headers = {},
      ...restConfig
    } = config;

    const url = this.buildURL(endpoint, params);
    
    const requestHeaders: HeadersInit = {
      'Content-Type': 'application/json',
      ...headers,
      ...(requiresAuth ? TokenManager.getAuthHeader() : {}),
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        ...restConfig,
        headers: requestHeaders,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      // Parse response
      const contentType = response.headers.get('content-type');
      const isJson = contentType?.includes('application/json');
      
      const data = isJson ? await response.json() : await response.text();

      // Handle error responses
      if (!response.ok) {
        this.handleError(data, response.status);
      }

      // Return successful response
      return data as T;
    } catch (error: any) {
      clearTimeout(timeoutId);
      
      // Handle abort/timeout
      if (error.name === 'AbortError') {
        throw {
          message: 'Request timeout. Please try again.',
          status: 408,
        } as ApiError;
      }

      // Handle other errors
      if (error.status) {
        throw error;
      }

      this.handleError(error);
    }
  }

  /**
   * GET request
   */
  async get<T>(endpoint: string, config?: RequestConfig): Promise<T> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'GET',
    });
  }

  /**
   * POST request
   */
  async post<T>(
    endpoint: string,
    data?: any,
    config?: RequestConfig
  ): Promise<T> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  /**
   * PUT request
   */
  async put<T>(
    endpoint: string,
    data?: any,
    config?: RequestConfig
  ): Promise<T> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  /**
   * PATCH request
   */
  async patch<T>(
    endpoint: string,
    data?: any,
    config?: RequestConfig
  ): Promise<T> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  /**
   * DELETE request
   */
  async delete<T>(endpoint: string, config?: RequestConfig): Promise<T> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'DELETE',
    });
  }

  /**
   * Upload file
   */
  async uploadFile<T>(
    endpoint: string,
    file: File,
    additionalData?: Record<string, any>,
    config?: RequestConfig
  ): Promise<T> {
    const formData = new FormData();
    formData.append('file', file);

    if (additionalData) {
      Object.entries(additionalData).forEach(([key, value]) => {
        formData.append(key, typeof value === 'object' ? JSON.stringify(value) : value);
      });
    }

    const { headers = {}, ...restConfig } = config || {};

    return this.request<T>(endpoint, {
      ...restConfig,
      method: 'POST',
      body: formData,
      headers: {
        ...headers,
        // Don't set Content-Type for multipart/form-data
        // Browser will set it automatically with boundary
      },
    });
  }

  /**
   * Download file
   */
  async downloadFile(
    endpoint: string,
    filename: string,
    config?: RequestConfig
  ): Promise<void> {
    const url = this.buildURL(endpoint, config?.params);
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        ...TokenManager.getAuthHeader(),
      },
    });

    if (!response.ok) {
      throw new Error('Download failed');
    }

    const blob = await response.blob();
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(downloadUrl);
  }
}

// ============================================================================
// EXPORT SINGLETON INSTANCE
// ============================================================================

const apiClient = new ApiClient();
export default apiClient;

// Export TokenManager for auth service
export { TokenManager };