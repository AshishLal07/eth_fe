import { z } from 'zod';

/**
 * Employee validation schema
 * Matches backend CreateEmployeeRequest from employee_dto.py
 *
 * Backend validation rules:
 * - employee_id: min_length=3, max_length=50, alphanumeric with _ and - allowed, normalized to UPPERCASE
 * - full_name: min_length=2, max_length=100
 * - email: EmailStr (valid email format)
 * - department: min_length=2, max_length=100
 */
export const createEmployeeSchema = z.object({
  employee_id: z
    .string()
    .min(3, 'Employee ID must be at least 3 characters')
    .max(50, 'Employee ID must not exceed 50 characters')
    .regex(/^[a-zA-Z0-9_-]+$/, 'Employee ID must be alphanumeric (- and _ allowed)')
    .transform((val) => val.toUpperCase()), // Backend normalizes to uppercase
  full_name: z
    .string()
    .min(2, 'Full name must be at least 2 characters')
    .max(100, 'Full name must not exceed 100 characters'),
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  department: z
    .string()
    .min(2, 'Department must be at least 2 characters')
    .max(100, 'Department must not exceed 100 characters'),
});

export type CreateEmployeeFormData = z.infer<typeof createEmployeeSchema>;

/**
 * Update employee validation schema
 * Matches backend UpdateEmployeeRequest from employee_dto.py
 */
export const updateEmployeeSchema = z.object({
  full_name: z
    .string()
    .min(2, 'Full name must be at least 2 characters')
    .max(100, 'Full name must not exceed 100 characters')
    .optional(),
  email: z.string().email('Invalid email address').optional(),
  department: z
    .string()
    .min(2, 'Department must be at least 2 characters')
    .max(100, 'Department must not exceed 100 characters')
    .optional(),
});

export type UpdateEmployeeFormData = z.infer<typeof updateEmployeeSchema>;
