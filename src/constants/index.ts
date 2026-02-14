export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';
export const APP_NAME = import.meta.env.VITE_APP_NAME || 'Ethara';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    ME: '/api/auth/me',
    REFRESH: '/api/auth/refresh',
  },
  EMPLOYEES: {
    LIST: '/api/employees',
    CREATE: '/api/employees',
    GET: (id: string) => `/api/employees/${id}`,
    UPDATE: (id: string) => `/api/employees/${id}`,
    DELETE: (id: string) => `/api/employees/${id}`,
  },
  ATTENDANCE: {
    LIST: '/api/attendance',
    CREATE: '/api/attendance/mark',  // Backend uses /mark endpoint
    GET: (id: string) => `/api/attendance/${id}`,
    UPDATE: (id: string) => `/api/attendance/${id}`,
    DELETE: (id: string) => `/api/attendance/${id}`,
  },
} as const;

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  EMPLOYEES: '/employees',
  ATTENDANCE: '/attendance',
  PROFILE: '/profile',
  SETTINGS: '/settings',
} as const;

export const LOCAL_STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER: 'user',
} as const;
