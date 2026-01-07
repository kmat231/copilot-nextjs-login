/**
 * API Client
 * Handles communication with the backend API
 * Includes request/response handling, error handling, and token management
 */

import axios, { AxiosInstance, AxiosError } from 'axios';
import { LoginRequest, LoginResponse, User } from './types';

class ApiClient {
  private client: AxiosInstance;
  private baseURL: string;

  constructor() {
    this.baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';
    
    this.client = axios.create({
      baseURL: this.baseURL,
      withCredentials: true, // Important: allows cookies to be sent with requests
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Response interceptor to handle token refresh and errors
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        // Handle 401 Unauthorized - token may be expired
        if (error.response?.status === 401) {
          // Clear session and redirect to login
          if (typeof window !== 'undefined') {
            localStorage.removeItem('user');
            window.location.href = '/login';
          }
        }
        return Promise.reject(error);
      }
    );
  }

  /**
   * POST /api/auth/login
   * Sends credentials to backend and receives JWT token
   */
  async login(data: LoginRequest): Promise<LoginResponse> {
    try {
      const response = await this.client.post<LoginResponse>('/api/auth/login', data);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * GET /api/auth/user
   * Retrieves current user information
   * Requires valid session/token
   */
  async getUser(): Promise<User> {
    try {
      const response = await this.client.get<User>('/api/auth/user');
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * POST /api/auth/logout
   * Clears session on backend
   */
  async logout(): Promise<void> {
    try {
      await this.client.post('/api/auth/logout');
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * POST /api/auth/refresh
   * Refreshes JWT token using refresh token
   */
  async refreshToken(): Promise<{ token: string }> {
    try {
      const response = await this.client.post<{ token: string }>('/api/auth/refresh');
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Error handler
   * Extracts error message from various error formats
   */
  private handleError(error: unknown): Error {
    if (axios.isAxiosError(error)) {
      const message = 
        error.response?.data?.message ||
        error.message ||
        'An error occurred';
      return new Error(message);
    }
    return new Error('An unknown error occurred');
  }
}

// Export singleton instance
export const apiClient = new ApiClient();
