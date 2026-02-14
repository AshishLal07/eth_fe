import { apiClient } from './api';
import { API_ENDPOINTS, LOCAL_STORAGE_KEYS } from '@/constants';
import type { ILoginRequest, IRegisterRequest, IAuthResponse, IUser } from '@/types';

export const authService = {
  async login(credentials: ILoginRequest): Promise<IAuthResponse> {
    const response = await apiClient.post<IAuthResponse>(
      API_ENDPOINTS.AUTH.LOGIN,
      credentials
    );

    // Store user data (token is stored as httpOnly cookie by backend)
    if (response.data.user) {
      localStorage.setItem(LOCAL_STORAGE_KEYS.USER, JSON.stringify(response.data.user));
    }

    return response.data;
  },

  async register(data: IRegisterRequest): Promise<IAuthResponse> {
    const response = await apiClient.post<IAuthResponse>(API_ENDPOINTS.AUTH.REGISTER, data);

    // Store user data (token is stored as httpOnly cookie by backend)
    if (response.data.user) {
      localStorage.setItem(LOCAL_STORAGE_KEYS.USER, JSON.stringify(response.data.user));
    }

    return response.data;
  },

  async logout(): Promise<void> {
    try {
      await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
    } finally {
      // Clear local storage regardless of API response (cookie is cleared by backend)
      localStorage.removeItem(LOCAL_STORAGE_KEYS.USER);
    }
  },

  async getCurrentUser(): Promise<IUser> {
    const response = await apiClient.get<IUser>(API_ENDPOINTS.AUTH.ME);
    return response.data;
  },

  getStoredUser(): IUser | null {
    const userStr = localStorage.getItem(LOCAL_STORAGE_KEYS.USER);
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch {
        return null;
      }
    }
    return null;
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem(LOCAL_STORAGE_KEYS.USER);
  },
};
