import { z } from 'zod';

/**
 * Login validation schema
 * Matches backend LoginRequest from login_dto.py
 */
export const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

/**
 * Register validation schema
 * Matches backend RegisterRequest from register_dto.py
 *
 * Backend validation rules:
 * - email: EmailStr (valid email format)
 * - username: min_length=3, max_length=50, alphanumeric with _ and - allowed
 * - password: min_length=8, must contain digit and letter
 * - full_name: Optional[str]
 */
export const registerSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(50, 'Username must not exceed 50 characters')
    .regex(/^[a-zA-Z0-9_-]+$/, 'Username must be alphanumeric (- and _ allowed)'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[0-9]/, 'Password must contain at least one digit')
    .regex(/[a-zA-Z]/, 'Password must contain at least one letter'),
  full_name: z.string().optional(),
});

export type RegisterFormData = z.infer<typeof registerSchema>;
