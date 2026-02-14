import { z } from 'zod';

/**
 * Attendance status enum matching backend
 */
export enum AttendanceStatus {
  PRESENT = 'present',
  ABSENT = 'absent',
}

/**
 * Mark attendance validation schema
 * Matches backend MarkAttendanceRequest from attendance_dto.py
 *
 * Backend validation rules:
 * - employee_id: min_length=3
 * - date: cannot be in the future
 * - status: AttendanceStatus enum ("present" | "absent")
 */
export const markAttendanceSchema = z.object({
  employee_id: z.string().min(3, 'Employee ID must be at least 3 characters'),
  attendance_date: z
    .string()
    .refine((val) => {
      const selectedDate = new Date(val);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      selectedDate.setHours(0, 0, 0, 0);
      return selectedDate <= today;
    }, 'Date cannot be in the future'),
  status: z.nativeEnum(AttendanceStatus),
});

export type MarkAttendanceFormData = z.infer<typeof markAttendanceSchema>;
