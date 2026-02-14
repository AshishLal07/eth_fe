import { RegisterFormData } from "@/schemas/auth.schema";

// User types
export interface IUser {
  id: string;
  email: string;
  username: string;
  full_name: string;
  is_active: boolean;
  is_superuser: boolean;
  created_at: string;
  updated_at: string;
}

// Auth types
export interface ILoginRequest {
  email: string;
  password: string;
}

export interface IRegisterRequest extends RegisterFormData {};

export interface IAuthResponse {
  message: string;
  user: IUser;
}

// Employee types
export interface IEmployee {
  id: string;
  employee_id: string;
  full_name: string;
  email: string;
  department: string;
  created_at: string;
  updated_at: string;
}

export interface ICreateEmployeeRequest {
  employee_id: string;
  full_name: string;
  email: string;
  department: string;
}

// Attendance types
export enum AttendanceStatus {
  PRESENT = 'present',
  ABSENT = 'absent',
}

export interface IAttendance {
  id: string;
  employee_id: string;
  date: string;
  status: AttendanceStatus | string;
  marked_by: string;
  created_at: string;
  updated_at: string;
}

export interface IMarkAttendanceRequest {
  employee_id: string;
  attendance_date: string; // ISO date format YYYY-MM-DD
  status: AttendanceStatus | string;
}

// API Response types
export interface IApiError {
  detail: string;
}

export interface IPaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  size: number;
  pages: number;
}
